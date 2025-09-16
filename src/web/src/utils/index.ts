
import axios from "axios";
import { PreviewCalLimit, DetailDateType, controlTypes, MeasureType, BusinessModelIconConstant, TARGET_NAME_FIELD_ID, COUNT_FIELD_ID, EngineType, SortType, ItemType, FieldType, FieldState, DesignFieldConstant, WidgetConstant, TableIconConstant, PublishStatus, ModuleType, CUSTOM_FIELD_CONFIG, ControlDimensionConfConstant, TableType } from '../contsant';


/**
 * 格式化日期为"%Y-%X-%d"
 * @param {Object} date
 * @return {string}
 */
export function formatDate(date: Obj, isStart?: boolean) {
    if (!BI.isNotNull(date)) {
        return '';
    }
    if (date.type === 1) {
        const month = date.value.month
            ? date.value.month
            : date.value.quarter
                ? date.value.quarter * 3 - (isStart ? 2 : 0)
                : isStart
                    ? 1
                    : 12;
        const day = date.value.day ? date.value.day : isStart ? 1 : 31;

        return `${date.value.year}-${BI.max([month, 1])}-${day}`;
    }

    return BI.print(date.value, '%Y-%X-%d');
}

/**
 * 判断过滤组件的值是否为空
 * @param {Object|Array} value
 * @return {boolean}
 */
export function isFilterValueNull(value: Obj) {
    // 判断区间为空: 年月区间左右选择后又清除{start: null, endL null}
    let isStartEmpty = false;
    let isEndEmpty = false;
    if (BI.isObject(value)) {
        if (BI.has(value, 'start')) {
            isStartEmpty = !BI.isNotNull(value.start);
        }
        if (BI.has(value, 'end')) {
            isEndEmpty = !BI.isNotNull(value.end);
        }
    }
    // 树标签：不限的情况下 v: [["_*_"], ["_*_"]..]
    const isLabelTreeNull = BI.isArray(value)
        ? !BI.some(value, (_idx: any, label: any) => !BI.isEqual(label, [BI.BICst.LIST_LABEL_TYPE.ALL]))
        : false;

    // 文本下拉，绑定参数的时候，清空后value为{assist: [], type: 1, value: []}
    // 勾选全选，逐个取选，value: {assist: [], type: 2, value: [...]}
    const stringListNull = BI.isEqual(value, BI.BICst.STRING_LIST_EMPTY_VALUE) || BI.isEqual(value, [[]]);

    // 一般控件，value: undefined | null, 列表树: {}
    return (
        !BI.isNotNull(value) || BI.isEmptyObject(value) || (isStartEmpty && isEndEmpty) || isLabelTreeNull || stringListNull
    );
}

/**
 * 是否是指标名称
 */
export function isTargetNameField(fieldId: string) {
    return fieldId?.includes(TARGET_NAME_FIELD_ID);
}

function getEngineTypeValue(engineType?: any): number | undefined {
    switch (engineType) {
        case EngineType.DIRECT:
            return BI.BICst.ENGINE_TYPE.DIRECT;
        case EngineType.SPIDER:
            return BI.BICst.ENGINE_TYPE.SPIDER;
        default:
            break;
    }
}

function getReqEngineTypeUrl(engineType?: any) {
    const type = getEngineTypeValue(engineType);

    return BI.isNotNull(type) ? `?engineType=${type}` : '';
}

/**
 * 根据原始字段id获取原始表名
 * @param {string} fId 字段id
 * @returns {string}
 */
export function getOriginTableNameById(fId: string) {
    try {
        // 原始字段id格式：表名_字段名，其它不能解析
        const items = fId.split('_');
        if (items.length <= 1) {
            return '';
        }

        const fieldCodeName = BI.first(items);

        // BI-80487 后端对表名的编码仅仅是将_转换为[5f]，不该过多解码
        return BI.replaceAll(fieldCodeName, '\\[5f\\]', '_');
    } catch (err) {
        return '';
    }
}

/**
 * 获取控件所用到的measures和表名合集
 * @param fieldId string
 * @returns string[]
 */
export function getControlUsedMeasuresAndTableNames(fieldIds: string[], measureHelper: any) {
    const measures: any = [];
    let generaTableNames: string[] = [];
    BI.each(BI.uniq(fieldIds), (_i: any, id: any) => {
        const measure = measureHelper.getMeasure(id);

        if (BI.isNotNull(measure)) {
            measures.push(measure);
        }

        const tableNames = measureHelper.getMeasureTableNames(id);

        if (tableNames) {
            generaTableNames = generaTableNames.concat(tableNames);
        } else {
            const tableName = isTargetNameField(id) ? '' : getOriginTableNameById(id);

            !BI.isEmptyString(tableName) && generaTableNames.push(tableName);
        }
    });

    return { measures, generaTableNames };
}


export class FetchSource {
    public origin = axios.CancelToken.source();
    public id: string;
    public url: string;

    private cancelled = false;

    constructor(id?: string, url?: string) {
        this.id = id || BI.UUID();
        this.url = url || '';
    }

    cancel(info?: string, data?: any) {
        // @ts-ignore
        // error.message
        this.origin.cancel({
            id: this.id,
            url: this.url,
            info,
            data,
        });

        this.cancelled = true;
    }

    isCancelled() {
        return this.cancelled;
    }

    // @ts-ignore
    get token() {
        return this.origin.token;
    }
}

// todo jimmy: crud里不该用templateHelper
const moduleRouterGetter = (templateHelper: any) =>
    `design${templateHelper.getPoolHelper().getPool().moduleRouter || ''}`;

function addGroup(group: Obj, poolHelper: any) {
    poolHelper.getPool().groups[group.id] = group;
}

/**
 * headers、urlParams暂用于兼容移动端，移动端请求需要传header或者url上带api_version
 * 通过对象配置方便扩展
 */
export function doPostByConfig(
    url: string,
    data: any,
    opt: {
        templateHelper: any;
        engineType?: number;
        source?: FetchSource;
        router?: string;
        showSectionError?: boolean;
        // 移动端请求兼容
        headers?: Obj;
        urlParams?: Obj;
    }
) {
    const { templateHelper, router, engineType, source, showSectionError } = opt;
    const link = templateHelper.getLink();
    const hasLink = link && templateHelper.getEntryType() === 2;

    const reportId = templateHelper.getReportId();
    const templateId = templateHelper.getId();

    let requestSource = source;
    let sourceId: string | null = null;

    if (!requestSource) {
        sourceId = BI.UUID();
        templateHelper.setRequestSource(sourceId, url);
        requestSource = templateHelper.getRequestSource(sourceId);
    }

    return BI.reqPost(url, {
        data,
        params: {
            reportId: templateHelper.isReport() ? reportId : undefined,
            reportEntryId: templateHelper.getBasePool()?.reportEntryId,
            templateId,
            entryType: templateHelper.getEntryType(),
            link: hasLink ? link : undefined,
            engineType,
            showSectionError,
            ...opt.urlParams,
        },
        moduleRouter: router ?? moduleRouterGetter(templateHelper),
        source: requestSource,
        headers: {
            sessionId: templateHelper.getSessionId(),
            ...opt.headers,
        },
    }).finally(() => {
        sourceId && templateHelper.deleteRequestSource(sourceId);
    });
}

function doGetByConfig(url: string, data: any, opt: { templateHelper: any; source?: FetchSource }) {
    const { templateHelper, source } = opt;

    const link = opt.templateHelper.getLink();
    const hasLink = link && templateHelper.getEntryType() === 2;

    let requestSource = source;

    if (!requestSource) {
        const sourceId = BI.UUID();
        templateHelper.setRequestSource(sourceId, url);
        requestSource = templateHelper.getRequestSource(sourceId);
    }

    return BI.reqGet(url, {
        params: {
            ...data,
            reportId: templateHelper.getReportId(),
            reportEntryId: templateHelper.getBasePool()?.reportEntryId,
            entryType: templateHelper.getEntryType(),
            link: hasLink ? link : undefined,
        },
        moduleRouter: moduleRouterGetter(templateHelper),
        source: requestSource,
        headers: {
            sessionId: opt.templateHelper.getSessionId(),
        },
    });
}

/**
 * 控件选表我的分析列表搜索
 * @param data
 * @returns
 */
export function getControlAnalysisSearchResult(
    data: any,
    opt: { templateHelper: any; source?: FetchSource; router: string }
) {
    return doPostByConfig('/controller/subjects/search', data, opt);
}

/**
 * 我的分析：表列表内搜索 -> 搜索结果：表
 * @param data
 * @param parentId 主题id
 */
export function getControlAnalysisTable(
    data: any,
    opt: { templateHelper: any; source?: FetchSource; router: string }
) {
    return doPostByConfig('controller/subject/table/search', data, opt);
}

export function getControlPublicFolder(id: string, opt: { templateHelper: any }): Promise<any> {
    return doGetByConfig(BI.Func.getEncodeURL('folders/common/controller/{packId}', id), {}, opt);
}

/**
 * 控件选表公共数据搜索
 * @param data
 * @returns
 */
export function getControlPublicSearchResult(
    data: any,
    opt: { templateHelper: any; source?: FetchSource; router: string }
) {
    return doPostByConfig('/controller/groups/search', data, opt);
}

/**
 * 选表-我的分析文件夹
 * @param id
 * @param opt
 */
export function getDesignAnalysisFolder(id: string, opt: { templateHelper: any }) {
    return doGetByConfig(BI.Func.getEncodeURL('folders/analysis/{subjectId}', id), {}, opt);
}

/**
 * 选表-我的分析列表第一层文件夹
 * @param opt
 */
export function getDesignAnalysisFolders(opt: { templateHelper: any }) {
    return doGetByConfig('folders/analysis', {}, opt).then((res: Obj) => {
        BI.each(res.data, (_index: any, group: Obj) => {
            addGroup(group, opt.templateHelper.getPoolHelper());
        });

        return res;
    });
}

/**
 * 控件-根据主题id获取我的分析的树结构
 * @param id
 * @param opt
 * @returns
 */
export function getDesignAnalysisTree(id: string, opt: { templateHelper: any }) {
    return doGetByConfig(BI.Func.getEncodeURL('folders/analysis/tree/{subjectId}', id), {}, opt);
}

/**
 * 选表-公共数据列表分组
 */
export function getDesignPublicFolders(opt: { templateHelper: any }) {
    return doGetByConfig('folders/common', {}, opt);
}


/**
 * 控件选表-选表时根据文件夹id获取公共数据的树结构
 * @param id
 * @param opt
 * @returns
 */
export function getDesignPublicTree(id: string, opt: { templateHelper: any }) {
    return doGetByConfig(BI.Func.getEncodeURL('folders/common/controller/tree/{packId}', id), {}, opt);
}

/**
 * 根据表名获取字段和数据信息
 * @param tableName 表名
 * @param opt
 */
export function getFields4Design(
    tableName: string,
    opt?: {
        engineType?: any;
        templateHelper: any;
    }
) {
    // BI-80573 添加组件时预览表需要取数据，且是高频操作。故要和widget/data一样在URL上加engineType，便于服务器转发，提升集群性能
    const tableEngineType = opt?.engineType || opt?.templateHelper.getPoolHelper().getEngineTypeByTableName(tableName);

    return doGetByConfig(
        BI.Func.getEncodeURL(`pack/{tableName}/fields${getReqEngineTypeUrl(tableEngineType)}`, tableName),
        {},
        opt!
    );
}

/**
 * 控件选字段-主题内所有跨表字段
 * @param subjectId
 */
export function getSubjectCrossMeasures(
    subjectId: string,
    opt: { templateHelper: any }
): Promise<any> {
    return doGetByConfig(BI.Func.getEncodeURL('subject/cross/measures/{subjectId}', subjectId), {}, opt);
}

/**
 * 控件选表-主题（不包含未更新的表）
 * @param subjectId
 */
export function getSubjectInfo(
    subjectId: string,
    opt: { templateHelper: any }
): Promise<any> {
    return doGetByConfig(BI.Func.getEncodeURL('subject/{subjectId}', subjectId), {}, opt);
}

export function getSubjectModel(
    data: {
        subjectId: string;
        widgetModel: any;
    },
    opt: { templateHelper: any }
) {
    return doPostByConfig('widget/model', data, opt);
}

export function sortItems<T>(
    items: T[] = [],
    itemType: any,
    sortType: any,
    tableCustomOrder?: string[]
): T[] {
    // 如果有自定义顺序，就按照自定义顺序排序
    if (tableCustomOrder && BI.isNotEmptyArray(tableCustomOrder) && sortType === SortType.CUSTOM) {
        return items.sort(
            (a, b) => tableCustomOrder.indexOf(a.name || a.id) - tableCustomOrder.indexOf(b.name || b.id)
        );
    }
    if (itemType === ItemType.TABLE) {
        // 否则，根据sortType来决定是按照字母顺序还是时间顺序排序
        const tables =
            sortType === SortType.LETTER
                ? BI.Func.getSortedResult(items, 'transferName')
                : BI.sortBy(items, 'initTime').reverse();
        // 再按照抽取在前 直连在后的顺序进行整理
        const directTables: Array<T> = [];
        const spiderTables: Array<T> = [];
        tables.forEach(table => {
            if (table.engineType === EngineType.SPIDER) {
                spiderTables.push(table);
            } else {
                directTables.push(table);
            }
        });

        return spiderTables.concat(directTables);
    }
    if (sortType === SortType.TIME) {
        return BI.sortBy(items, 'initTime').reverse();
    }

    return BI.Func.getSortedResult(items, 'name');
}

/**
 * 获取指定表所包含的符合控件使用的measures
 * @param field 字段配置
 * @param templateHelper TemplateHelper
 * @param targetFieldTypes 字段类型
 */
export function isFieldValid(field: any, templateHelper: any, targetFieldTypes: number[] = []) {
    const { type, id, source, calculate } = field;
    // 如果有指定字段类型，则需要过滤类型
    if (!(BI.isEmptyArray(targetFieldTypes) || targetFieldTypes.includes(type))) {
        return false;
    }

    // 2. 不支持非原始聚合字段
    if ((source || calculate) && templateHelper.getMeasurePoolHelper().checkFieldIsAggByFId(id)) {
        return false;
    }

    const measureHelper = templateHelper.getMeasurePoolHelper().getMeasureHelper();
    // 3. 不支持分析函数(def_add def_sub)
    if (measureHelper.checkFieldIsDef(id)) {
        return false;
    }

    // 5. 不支持聚合指标
    if (type === FieldType.NUMBER_AGG_INDEX) {
        return false;
    }

    // 6. 不支持引用函数
    if (measureHelper.checkFieldIsReference(id)) {
        return false;
    }

    // 4. 不能包含参数
    return measureHelper.getParametersInCalTargets(id).length === 0;
}

/**
 * 计算字段的原始类型
 * @param type 字段类型
 * @return {*}
 */
export function calcOriginalFieldType(type: number) {
    let originalFieldType = type;
    BI.some(DesignFieldConstant, (_index: any, fieldObj: Obj) => {
        if (type === fieldObj.transferType) {
            originalFieldType = fieldObj.type;

            return true;
        }
    });

    return originalFieldType;
}

/**
 * 根据字段类型获取抽象属性
 * @param {number} fieldType 字段类型
 * @returns {object} 字段抽象属性常量对象
 */
export function getAttrByFieldType(fieldType: number) {
    return (
        BI.find(DesignFieldConstant, (_index: any, obj: any) => obj.type === fieldType) ||
        ({} as any)
    );
}

export function isCalculateFieldByFieldType(type: number) {
    const fieldAttr = getAttrByFieldType(type);

    return [BI.BICst.BASE_TYPE.CALCULATE, BI.BICst.BASE_TYPE.AGG_CALC].includes(fieldAttr.baseType);
}
export function getTableIcon(table: any) {
    const item = BI.find(TableIconConstant, (_idx, item) => item.type === table.type);
    if (item?.actualValue) {
        return item?.actualValue;
    }
    const iconCls = BI.isNotNull(item) && BI.isNotNull(item.value) ? item.value : 'analysis-table';
    const isPublished = [PublishStatus.PUBLISH, PublishStatus.APPLYING].includes(table?.publishStatus);

    if (table.moduleType === ModuleType.PUBLIC && item?.type === TableType.ANALYSIS) {
        return `${table.engineType || 'spider'}-public-${iconCls}`;
    }

    return `${table.engineType || 'spider'}${isPublished ? '-published' : ''}-${iconCls}`;
}

export function getBusinessModelIcon(model: any) {
    const iconCls = BusinessModelIconConstant[0];

    return 'engineType' in model ? `${model.engineType}-${iconCls}-font` : `spider-${iconCls}-font`;
}

export function getCrossTableIcon(engineType: any) {
    return engineType === EngineType.SPIDER ? 'spider-cross-table-font' : 'direct-cross-table-font';
}

/**
 * 获取主题内业务模型字段
 * @param modelId
 */
export function getSubjectBusinessModelFields(modelId: string): Promise<any> {
    return BI.reqGet(`/cache/model/${modelId}/structure`);
}

/**
 * 获取主题内业务模型字段
 * @param modelId
 */
export function getDashboardSubjectBusinessModelFields(
    modelId: string,
    opt?: {
        engineType?: EngineType;
        templateHelper: any;
    }
): Promise<any> {
    return BI.doGetByConfig(
        `model/${modelId}/structure${getReqEngineTypeUrl(
            opt?.templateHelper.getPoolHelper().getEngineTypeByBusinessModelId(modelId)
        )}`,
        {},
        opt!
    );
}

/**
 * 表title
 * @param {object} table
 * @param {boolean} disabled
 * @param engineType
 * @returns {*|string}
 */
export function getTableTitle(table: any, disabled: boolean, engineType: EngineType | null) {
    if (BI.isNotNull(engineType) && engineType !== table.engineType && disabled) {
        return BI.i18nText('BI-Conf_Engine_Type_No_Match');
    }
    const titleArr: Array<string> = [];
    const tableName = BI.Utils.getTableDisplayName(table);
    titleArr.push(disabled ? BI.i18nText('BI-Conf_Table_Name_With_Colon') + tableName : tableName);
    if (BI.isKey(table.comment)) {
        titleArr.push(BI.i18nText('BI-Conf_Table_Comment_Colon') + table.comment);
    }
    if (BI.isNotEmptyString(table.position)) {
        titleArr.push(BI.i18nText('BI-Conf_Position_With_Colon') + table.position);
    }
    if (!disabled) {
        return titleArr.join('\n');
    }
    if (table.dependencyCircle) {
        return BI.i18nText('BI-Design_Table_Permission_Dependency_Circle', tableName);
    }
    if (table.isChild) {
        titleArr.unshift(BI.i18nText('BI-Conf_Child_Table_Cannot_Select'));
    } else if (table.isRelationsUpdated === false) {
        titleArr.unshift(BI.i18nText('BI-Conf_Relation_With_Selected_Fields_Not_Updated'));
    } else if (table.isNotRelative) {
        titleArr.unshift(BI.i18nText('BI-Conf_Not_Relative_To_Selected_Fields'));
    } else {
        titleArr.unshift(BI.i18nText('BI-Conf_Current_Table_Not_Update'));
    }

    return titleArr.join('\n');
}

export function insertDropPlaceholder(region: any, e: any, placeholder: any, wrapper: any) {
    const $region = region.element;
    const items = $region.find('.region-dimension-button');
    const insert = BI.some(items, (_i, item) => {
        const isInItem = $(item).__isMouseInBounds__(e);
        if (isInItem) {
            const $item = $(item);
            const itemLeft = $item.offset().left;
            const itemWidth = $item.width();
            if (e.pageX - itemLeft > itemWidth / 2) {
                $item.after(placeholder);
            } else {
                $item.before(placeholder);
            }

            return true;
        }
    });
    const range = wrapper ? wrapper.element || wrapper : $region;
    // 外部移进来的
    if (!insert && placeholder.parent().length === 0 && range.__isMouseInBounds__(e)) {
        $region.append(placeholder);

        return;
    }
    // region内部移动
    if (BI.size(items) > 0) {
        const lastItem = $(items[items.length - 1]);
        const left = lastItem.offset().left;
        const inBlankArea = e.pageX > left + lastItem.width() && e.pageY > lastItem.offset().top;
        // 优化交互left != 0 排除拖拽最后一个字段&这个字段被display为none了
        if (left !== 0 && !insert && placeholder.parent().length > 0 && inBlankArea && placeholder.next().length > 0) {
            $region.append(placeholder);
        }
    }
}

export function addRegionBorder(el: any) {
    el.addClass('bi-region-highlight-border');
}

export function removeRegionBorder(el: any) {
    el.removeClass('bi-region-highlight-border');
}

/**
 * 根据组件类型获取组件名
 * @param {number} type 组件类型
 * @returns {string} 组件名
 */
export function getDefaultWidgetNameByWidgetType(type: number) {
    let name = BI.i18nText('BI-Design_Unnamed_Component');
    BI.some(WidgetConstant, (_i, item) => {
        if (item.type === type) {
            name = item.name;

            return true;
        }
    });

    return name;
}

// widgetName是使用富文本编辑器创建的，获取纯文本时需要一次decode
/**
 * 获取纯文本组件名
 * @param name 组件名
 * @return {*}
 */
export function getPlainTextWidgetNameByName(name: string = '') {
    return BI.NicEditor.htmlDecode(
        name.replaceAll(BI.BICst.REGULAR_STRING.HTML_STYLE_TAG, '').replaceAll(BI.BICst.REGULAR_STRING.ENTER, '')
    );
}

export function getDynamicDefaultValue(widgetType: number, value: Obj, showTime: number | null) {
    switch (widgetType) {
        case BI.BICst.DESIGN.WIDGET.STRING:
        case BI.BICst.DESIGN.WIDGET.STRING_LIST:
        case BI.BICst.DESIGN.WIDGET.STRING_LABEL:
        case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
        case BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN:
            return {
                assist: [],
                // Multi 代表正选，ALL 代表反选
                type: BI.Selection.Multi,
                value: [value],
            };
        case BI.BICst.DESIGN.WIDGET.YEAR:
            return {
                type: BI.DynamicDatePane.Static,
                value: {
                    year: value.year,
                },
            };
        case BI.BICst.DESIGN.WIDGET.MONTH:
            return {
                type: BI.DynamicDatePane.Static,
                value: {
                    year: value.year,
                    month: value.month,
                },
            };
        case BI.BICst.DESIGN.WIDGET.QUARTER:
            return {
                type: BI.DynamicDatePane.Static,
                value: {
                    year: value.year,
                    quarter: value.quarter,
                },
            };
        case BI.BICst.DESIGN.WIDGET.DATE:
        case BI.BICst.DESIGN.WIDGET.DATE_PANE:
        default:
            if (showTime === BI.BICst.SHOW_TIME.SHOW) {
                return {
                    type: BI.DynamicDatePane.Static,
                    value: {
                        year: value.year,
                        month: value.month,
                        day: value.day,
                        hour: value.hour,
                        minute: value.minute,
                        second: value.second,
                    },
                };
            }

            return { type: BI.DynamicDatePane.Static, value: { year: value.year, month: value.month, day: value.day } };
    }
}

/**
 * 获取字段提示
 * @param state 字段状态
 * @return {*}
 */
export function getTipTextByFieldState(state: number) {
    let tipText = '';
    switch (state) {
        case BI.BICst.DIMENSION_STATE.FIELD_MISS:
            tipText = BI.i18nText('BI-Design_Current_Field_Lost');
            break;
        case FieldState.NO_AUTH:
        case FieldState.DATA_PREVIEW:
            return BI.i18nText('BI-Basic_Field_No_Auth');
        case BI.BICst.DIMENSION_STATE.FIELD_TYPE_ERROR:
            tipText = BI.i18nText('BI-Conf_Field_Type_Changed');
            break;
        case BI.BICst.DIMENSION_STATE.AGG_IN_DETAIL:
            tipText = BI.i18nText('BI-Design_Detail_Table_Not_Support_AGG');
            break;
        case BI.BICst.DIMENSION_STATE.RAPID_IN_DETAIL:
            tipText = BI.i18nText('BI-Design_Detail_Table_Not_Support_Rapid');
            break;
        case BI.BICst.DIMENSION_STATE.GROUP_TYPE_ERROR:
            tipText = BI.i18nText('BI-Design_Group_Type_Lost');
            break;
        case FieldState.TABLE_CONSANGUINITY_LEVEL_LIMIT:
            tipText = BI.i18nText('BI-Conf_Current_Table_Consanguinity_Over_Limit');
            break;
        default:
            tipText = '';
    }

    return tipText;
}

/**
 * 获取维度类型
 * @param fieldType 指标类型
 * @return {*}
 */
export function getDimensionTypeByFieldType(fieldType: number) {
    return getAttrByFieldType(fieldType).dimensionType;
}

export function setControlDefaultFieldConfig(dimConfig: any, poolHelper: any) {
    const defaultFieldSettings = BI.Providers.getProvider('bi.provider.design.field.default.setting').getDefaultFiledConfig();
    if (BI.isEmptyArray(defaultFieldSettings)) {
        return;
    }

    const fieldId = dimConfig.fieldId;
    BI.each(defaultFieldSettings, (_idx, customFieldConfig: any) => {
        if (customFieldConfig.id === fieldId || customFieldConfig.name === poolHelper.getFieldNameById(fieldId)) {
            const injectValue: Obj = customFieldConfig.value;

            if (customFieldConfig.key === 'sort') {
                let sortType = BI.BICst.DESIGN.SORT.FILTER_ASC;
                if (injectValue.type === CUSTOM_FIELD_CONFIG.DESC_SORT_TYPE) {
                    sortType = BI.BICst.DESIGN.SORT.FILTER_DESC;
                }
                if (injectValue.type === CUSTOM_FIELD_CONFIG.AES_SORT_TYPE) {
                    sortType = BI.BICst.DESIGN.SORT.FILTER_ASC;
                }

                let targetFieldId = injectValue.sortTarget;
                if (injectValue.sortTargetName) {
                    const tableName = poolHelper.getTableNameByFieldIdInDataPool(fieldId);
                    BI.some(poolHelper.getFieldsByTableName(tableName), (_idx, field: any) => {
                        if (injectValue.sortTargetName === poolHelper.getFieldNameById(field.id)) {
                            targetFieldId = field.id;
                        }
                    });
                    if (targetFieldId) {
                        dimConfig.sort = {
                            type: sortType,
                            targetFieldId,
                        };
                    }
                }
            }
        }
    });
}

/**
 * 为控件添加维度指标
 * @param {array} fields 添加的字段
 * @param {TemplateHelper} templateHelper 添加的字段
 * @returns {array} 添加成功的维度指标
 */
export function addDimensions4Control(fields: any[], templateHelper: any) {
    const dims: Obj[] = [];
    const controlDimensionConfConstant = BI.deepClone(ControlDimensionConfConstant);
    BI.each(fields, (_i, field) => {
        const dId = BI.UUID();
        const type = getDimensionTypeByFieldType(field.type);
        const name =
            field.transferName ||
            templateHelper.getPoolHelper().getFieldTransferNameFromPoolById(field.id) ||
            field.name;

        const dim = {
            ...controlDimensionConfConstant,
            id: dId,
            type,
            fieldId: field.id,
            name,
            sort: {
                type: BI.BICst.DESIGN.SORT.FILTER_ASC,
                targetFieldId: field.id,
            },
        };
        setControlDefaultFieldConfig(dim, templateHelper.getPoolHelper());
        dims.push(dim);
    });

    return dims;
}

export const mergeUtils = <T>(utils: T): T => {
    BI.Utils = BI.Utils || {};
    BI.extend(BI.Utils, utils);

    return BI.Utils;
};

/**
 * 是否是记录数
 */
export function isCountField(fieldId: string) {
    return fieldId?.includes(COUNT_FIELD_ID);
}

export const CommonUtils = mergeUtils({
    /**
     * 获取当前用户名
     * @returns {string} 当前用户名
     */
    getCurrentUsername() {
        if (BI.isNotNull(BI.personal)) {
            return BI.personal.username;
        }
        if (BI.isNotNull(window.Dec) && BI.isNotNull(Dec.personal)) {
            return Dec.personal.username;
        }
    },
    /**
     * 获取当前用户ID
     * @returns {string} 当前用户ID
     */
    getCurrentUserId() {
        if (BI.isNotNull(BI.personal)) {
            return BI.personal.userId;
        }
        if (BI.isNotNull(window.Dec) && BI.isNotNull(Dec.personal)) {
            return Dec.personal.userId;
        }
    },
    /**
     * 根据字段field获取字段显示名
     * @param {object} field 目标字段
     * @returns {string}
     */
    getFieldDisplayName(field: Obj) {
        return field.transferName || field.name || '';
    },
    /**
     * 对field数组以key为基准按类型分组排序, 默认key为name
     * @param fields 待排序字段
     * @param k 排序依赖属性
     * @param tKey 类型依赖属性
     * @returns {*|void}
     */
    getSortedFields<T = any>(fields: T[], k?: string, tKey?: string): T[] {
        const key = k || 'name';
        const typeKey = tKey || 'type';
        const strFields: any[] = [];
        const strCalFields: any[] = [];
        const numFields: any[] = [];
        const numAggFields: any[] = [];
        const numCalFields: any[] = [];
        const dateFields: any[] = [];
        const dateCalFields: any[] = [];
        BI.each(fields, (_idx, field) => {
            switch (field[typeKey]) {
                case BI.BICst.COLUMN.STRING:
                case BI.BICst.COLUMN.STRING_DIMENSION:
                case BI.BICst.COLUMN.NUMBER_DIMENSION:
                case BI.BICst.COLUMN.TRANSFORM_FROM_STRING_DIMENSION:
                    strFields.push(field);
                    break;
                case BI.BICst.COLUMN.STRING_CREATED_BY_CALC:
                    strCalFields.push(field);
                    break;
                case BI.BICst.COLUMN.NUMBER:
                case BI.BICst.COLUMN.COUNTER:
                case BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER:
                case BI.BICst.COLUMN.NUMBER_INDEX:
                case BI.BICst.COLUMN.NUMBER_AGG_INDEX:
                    field.aggregate ? numAggFields.push(field) : numFields.push(field);
                    break;
                case BI.BICst.COLUMN.CALCULATE:
                case BI.BICst.COLUMN.TRANSFORM_FROM_CALC:
                    numCalFields.push(field);
                    break;
                case BI.BICst.COLUMN.DATE:
                case BI.BICst.COLUMN.DATE_DIMENSION:
                    dateFields.push(field);
                    break;
                case BI.BICst.COLUMN.DATE_CREATED_BY_CALC:
                    dateCalFields.push(field);
                    break;
                default:
                    break;
            }
        });

        return BI.concat(
            BI.Func.getSortedResult(numFields, key),
            BI.Func.getSortedResult(numAggFields, key),
            BI.Func.getSortedResult(numCalFields, key),
            BI.Func.getSortedResult(strFields, key),
            BI.Func.getSortedResult(strCalFields, key),
            BI.Func.getSortedResult(dateFields, key),
            BI.Func.getSortedResult(dateCalFields, key)
        );
    },

    /**
     * 过滤条件转树
     * @param conditions
     * @returns {*}
     */
    transformConditions2Tree(conditions: Obj[]) {
        const self = this;
        BI.each(conditions, (_i, condition) => {
            condition.id || (condition.id = BI.UUID());
            condition.value = condition.filterType;
            if (
                condition.filterType === BI.BICst.ANALYSIS_FILTER_TYPE.AND ||
                condition.filterType === BI.BICst.ANALYSIS_FILTER_TYPE.OR
            ) {
                condition.children = condition.filterValue;
                self.transformConditions2Tree(condition.children);
            }
        });

        return conditions;
    },
});

/**
 * 是否是控件
 * @param widgetType 组件类型
 * @return {*}
 */
export function isControlWidgetByWidgetType(widgetType: Number) {
    return BI.contains(controlTypes, widgetType);
}

const checkValueValid = (type: number, value: Obj, hasUrlParams: boolean) => {
    if (BI.isEmpty(value)) {
        return hasUrlParams;
    }
    switch (type) {
        case BI.BICst.DESIGN.WIDGET.NUMBER:
            return !(BI.isEmptyString(value.min) && BI.isEmptyString(value.max));
        case BI.BICst.DESIGN.WIDGET.DATE_PANE: {
            const v = value.value || value;
            if (value.type === BI.BICst.DATE_TYPE.STATIC) {
                return BI.isNotNull(v.year) && BI.isNotNull(v.month) && BI.isNotNull(v.day);
            }

            return true;
        }
        default:
            return true;
    }
};

/**
 * 处理动态日期偏移
 * 比如说偏移类型是上一区间, 那就把其他详细配置清除掉
 */
const dealWithDateOffset = (filterValue: Obj = {}) => {
    let offset = filterValue.offset;
    if (filterValue?.type === DetailDateType.LAST_SAME_PERIOD) {
        offset = {};
    }

    return offset;
};

/**
 * 格式化过滤项
 * @param filter 过滤项
 * @return {*}
 */
const parseFilter = (filter: Obj, templateHelper: any) => {
    const filterType = filter.filterType,
        filterValue = filter.filterValue;
    if (filterType === BI.BICst.ANALYSIS_FILTER_TYPE.AND || filterType === BI.BICst.ANALYSIS_FILTER_TYPE.OR) {
        BI.each(filterValue, (_i, value: Obj) => {
            parseFilter(value, templateHelper);
        });
    }
    // wId的需要转化控件值
    if (BI.isNotNull(filterValue) && BI.has(filterValue, 'wId')) {
        const filterWId = filterValue.wId;
        const widgetHelper = templateHelper.getWidgetHelper(filterWId);
        let wValue = templateHelper.isWidgetExistById(filterWId) ? widgetHelper.getResultWidgetValue() : null;

        let type, value;

        wValue = wValue || CalculationUtils.getDefaultFilterValue(filterType);
        switch (filterType) {
            case BI.BICst.ANALYSIS_FILTER_DATE.BELONG_DATE_WIDGET_VALUE:
            case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BELONG_DATE_WIDGET_VALUE:
                type = widgetHelper?.getWidgetType();
                filter.filterValue = {
                    widget: {
                        type,
                        value: wValue,
                        point: BI.contains(
                            [
                                BI.BICst.DESIGN.WIDGET.DATE_INTERVAL,
                                BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
                                BI.BICst.DESIGN.WIDGET.TIME_GROUP,
                            ],
                            type
                        )
                            ? BI.BICst.DATE_TIME_TYPE.INTERVAL
                            : BI.BICst.DATE_TIME_TYPE.POINT,
                    },
                    offset: dealWithDateOffset(filterValue),
                    type: filterValue?.type,
                };
                break;
            case BI.BICst.ANALYSIS_FILTER_DATE.LESS_THAN_DATE_WIDGET_VALUE:
            case BI.BICst.ANALYSIS_FILTER_DATE.MORE_THAN_DATE_WIDGET_VALUE:
            case BI.BICst.ANALYSIS_FILTER_DATE.EQUAL_TO_DATE_WIDGET_VALUE:
            case BI.BICst.ANALYSIS_FILTER_DATE.NOT_EQUAL_TO_DATE_WIDGET_VALUE:
                value = BI.isNull(wValue)
                    ? null
                    : filterValue.startOrEnd === 1
                        ? wValue.start
                        : filterValue.startOrEnd === 2
                            ? wValue.end
                            : wValue;
                filter.filterValue = {
                    widget: {
                        type: widgetHelper?.getWidgetType(),
                        value,
                        point: BI.BICst.DATE_TIME_TYPE.POINT,
                    },
                    offset: filterValue.offset,
                };
                break;
            default:
                break;
        }
    }

    return filter;
};

function triggerTableCache(
    widgetSetting: any,
    opt: {
        templateHelper: any;
        needReqTableCache?: boolean;
    }
) {
    return opt.templateHelper.checkUseFullData(widgetSetting).then(useFullData => {
        const previewCalLimit = BI.isNull(useFullData)
            ? undefined
            : useFullData
                ? PreviewCalLimit.ALL
                : PreviewCalLimit.PART_LARGE;
        return previewCalLimit;
    });
}

// /**
//  * 获取组件展示数据
//  * @param {object} widgetSetting 组件信息
//  * @param {object} opt 组件信息
//  */
// export function getWidgetData(
//     widgetSetting: any,
//     opt: {
//         templateHelper: any;
//         engineType?: EngineType;
//         headers?: Obj;
//         urlParams?: Obj;
//         source?: FetchSource;
//         showSectionError?: boolean;
//         needReqTableCache?: boolean;
//         useOriginalData?: boolean;
//     }
// ) {
//     // BI-80013 给仪表板的data请求的url上加上engineType，便于服务器转发，提升集群性能
//     // KERNEL-19502 改在doPostByConfig中加了
//     const url = `widget/data`;
//
//     // 先屏蔽 socket 请求方案
//     // return SocketRequestPool.add(SocketEvent.GET_WIDGET_DATA, SocketEvent.PUSH_WIDGET_DATA, {
//     //     parameters: {
//     //         engineType: getEngineTypeValue(opt.engineType),
//     //     },
//     //     payloads: widgetSetting,
//     // }).catch(() => {
//     //     // 失败则换用 http
//     //     return doPostByConfig(url, CalculationUtils.adjustWidgetData(widgetSetting, opt.templateHelper), opt);
//     // });
//     return triggerTableCache(widgetSetting, opt).then(previewCalLimit => {
//         const setting = opt.useOriginalData
//             ? widgetSetting
//             : CalculationUtils.adjustWidgetData(widgetSetting, opt.templateHelper, previewCalLimit);
//
//         return doPostByConfig(url, setting, { ...opt, engineType: getEngineTypeValue(opt.engineType) });
//     });
// }

// export const CalculationUtils = mergeUtils({
//     /**
//      * 根据维度信息获取维度的所有值(自定义排序)
//      * @param {string} tableName 表名
//      * @param {object} dimension 维度信息
//      * @param {object} opt 维度信息
//      */
//     getDimensionDataByDimension: (
//         tableNames: string[],
//         dimension: any,
//         opt: {
//             templateHelper: any;
//             isModelField?: boolean;
//         }
//     ) => {
//         // 这里用templateHelper，添加控件，弹出控件面板，还没确认添加，templateHelper里没widgetHelper
//         const { templateHelper, isModelField = false } = opt;
//         const measureHelper = templateHelper.getMeasurePoolHelper().getMeasureHelper();
//         const reportId = templateHelper.getReportId();
//         const engineType = isModelField
//             ? templateHelper.getPoolHelper().getEngineTypeByTableName(tableNames[0])
//             : templateHelper.getPoolHelper().getEngineTypeByTableName(tableNames[0]);
//         const fieldIds: string[] = BI.uniq(BI.concat([dimension.fieldId], dimension?.sort?.targetFieldId || []));
//
//         const measures = BI.uniqBy(
//             fieldIds.reduce<any[]>(
//                 (result, fieldId) => result.concat(measureHelper.getRelationMeasures(fieldId)),
//                 []
//             ),
//             'id'
//         ).filter(measure => measure.measureType !== MeasureType.PARAMETER);
//
//         const view: any = {};
//         view[BI.BICst.REGION.DIMENSION1] = [dimension.id];
//         view[BI.BICst.REGION.TARGET1] = [];
//
//         const dimensions: KeyMap<any> = {};
//         dimensions[dimension.id] = dimension;
//
//         const widget = {
//             dimensions,
//             type: BI.BICst.DESIGN.WIDGET.TABLE,
//             view,
//             wId: BI.UUID(),
//             tableName: isModelField ? [] : tableNames,
//             measures,
//             page: 0,
//             reportId,
//             realData: true,
//             settings: {
//                 tableStyle: {
//                     rowCounts: 100,
//                 },
//             },
//             widgetParameters: measureHelper.getWidgetParameters(),
//         };
//
//         return getWidgetData(widget, {
//             templateHelper,
//             engineType,
//         }).then(res => BI.first(res.data.items).children);
//     },
//     getWidgetDataMeasureTables: (
//         measures: any[],
//         dimensions: KeyMap<any>,
//         measurePoolHelper: any
//     ) => {
//         const value: KeyMap<Obj> = {};
//         BI.each(measures, (_, measure) => {
//             const { id, measureType } = measure;
//             if (measureType === MeasureType.PARAMETER) {
//                 return;
//             }
//             const tables = measurePoolHelper.getMeasureHelper().isBusinessModelMeasureById(id)
//                 ? []
//                 : measurePoolHelper.getTableNamesByFieldId(id);
//             const engineType = measurePoolHelper.getEngineTypeByFieldId(id);
//             const measureId = measurePoolHelper.getMeasureHelper().getMeasureId(id);
//
//             value[id] = {
//                 id,
//                 measureId,
//                 tables,
//                 engineType,
//             };
//         });
//         const targetNameDimension = BI.find(dimensions, (_, dimension: any) => isTargetNameField(dimension.fieldId));
//         if (targetNameDimension) {
//             value[targetNameDimension.fieldId] = {
//                 tables: [],
//                 engineType: measurePoolHelper.getEngineTypeByFieldId(targetNameDimension.fieldId),
//             };
//         }
//
//         return value;
//     },
//     adjustWidgetData: (widget: any, templateHelper: any, limit?: any) => {
//         const queryInfoKeys = [
//             'queryId',
//             'title',
//             'widgetIdValueMap',
//             'linkageSetting',
//             'linkageWidgets',
//             'linkages',
//             'jump',
//             'parameter',
//             'clicked',
//             'bounds',
//             'widgetId',
//             'reportWidgetId',
//             'measureTables',
//             'usedBIBusinessModels',
//             'globalFilter',
//         ];
//
//         const deleteKeys = [
//             'reportName',
//             'userId',
//             'userName',
//             'sessionId',
//             'reportId',
//             'globalFilter',
//             'parameter',
//             'linkage',
//             'realWidgetId',
//             'sourceName',
//         ];
//
//         const queryInfo: KeyMap<any> = {
//             userId: CommonUtils.getCurrentUserId(),
//             userName: CommonUtils.getCurrentUsername(),
//             sessionId: templateHelper.getSessionId(),
//             subjectId: templateHelper.getSubjectId(),
//             globalFilter: BI.isEmptyObject(templateHelper.getGlobalFilter()) ? null : templateHelper.getGlobalFilter(),
//         };
//
//         if (templateHelper.isDoc()) {
//             queryInfo.docName = templateHelper.getDocName();
//             queryInfo.docId = templateHelper.getDocId();
//         } else if (templateHelper.isReport()) {
//             queryInfo.reportName = templateHelper.getName();
//             queryInfo.reportId = templateHelper.getReportId();
//         }
//
//         queryInfoKeys.forEach(key => {
//             let value: any;
//             switch (key) {
//                 case 'linkages':
//                     value = widget.linkage;
//                     break;
//                 case 'linkageWidgets':
//                     value = widget.linkageWidgets;
//                     break;
//                 case 'parameter':
//                     value = widget.parameter;
//                     break;
//                 case 'title':
//                     value = getPlainTextWidgetNameByName(templateHelper.getWidgetsDisplayName()[widget.wId]);
//                     break;
//                 case 'reportWidgetId':
//                     value = templateHelper.isReport() ? widget.wId : undefined;
//                     break;
//                 case 'widgetId':
//                     value = widget.realWidgetId;
//                     break;
//                 case 'measureTables': {
//                     const measurePoolHelper = templateHelper.getMeasurePoolHelper();
//                     value = CalculationUtils.getWidgetDataMeasureTables(
//                         widget.measures,
//                         widget.dimensions,
//                         measurePoolHelper
//                     );
//                     break;
//                 }
//                 case 'usedBIBusinessModels': {
//                     value = {};
//                     const measurePoolHelper = templateHelper.getMeasurePoolHelper();
//
//                     const dealMeasure = (id: string) => {
//                         const measureValue = measurePoolHelper.getMeasureHelper().getMeasure(id);
//                         // 计算字段,复制的字段走measureTables
//                         if (
//                             measureValue &&
//                             !measureValue.targetIds &&
//                             (measureValue.measureType === MeasureType.BUSINESS_MODEL ||
//                                 measurePoolHelper.getMeasureHelper().isBusinessModelMeasureById(id))
//                         ) {
//                             const businessModelIds = measurePoolHelper.getMeasureBusinessModelIdsByFieldId(id) || [];
//                             const engineType = measurePoolHelper.getMeasureHelper().getEngineType(id);
//
//                             businessModelIds.forEach(modelId => {
//                                 value[modelId] = value[modelId] || {
//                                     id: modelId,
//                                     fields: [],
//                                     engineType,
//                                 };
//                                 if (!value[modelId].fields.find(field => field.id === measureValue.id)) {
//                                     value[modelId].fields.push({ ...measureValue });
//                                 }
//                             });
//                         }
//                     };
//
//                     BI.each(widget.measures, (_, measure) => {
//                         const { id, source } = measure;
//                         dealMeasure(source || id);
//                     });
//
//                     const linkageSetting = widget.queryInfo?.linkageSetting || widget.linkageSetting;
//                     if (linkageSetting) {
//                         BI.each(linkageSetting, (wId: string, setting) => {
//                             if (
//                                 BI.isNull(setting.enable) ||
//                                 setting.enable ||
//                                 BI.has(widget.queryInfo?.linkageWidgets, wId)
//                             ) {
//                                 setting.depSetting?.dep.forEach(({ from, to }: { from: string; to: string }) => {
//                                     dealMeasure(from);
//                                     dealMeasure(to);
//                                 });
//                             }
//                         });
//                     }
//
//                     break;
//                 }
//                 case 'globalFilter': {
//                     const jump = BI.get(queryInfo, 'globalFilter.linkedWidget.jump');
//                     if (BI.isNotEmptyArray(jump)) {
//                         const jumpTargetFieldIds: string[] = [];
//                         jump.forEach((jumpDetail: { sourceTargetFields: Obj[] }) => {
//                             jumpTargetFieldIds.push(
//                                 ...map<Obj[], string>(jumpDetail.sourceTargetFields, 'targetFieldId')
//                             );
//                         });
//                         queryInfo.usedBIBusinessModels = queryInfo.usedBIBusinessModels || {};
//                         const usedBIBusinessModels = queryInfo.usedBIBusinessModels;
//                         const measurePoolHelper = templateHelper.getMeasurePoolHelper();
//                         BI.each(jumpTargetFieldIds, (_, fieldId) => {
//                             if (measurePoolHelper.getMeasureHelper().isBusinessModelMeasureById(fieldId)) {
//                                 const field = measurePoolHelper.getFieldById(fieldId);
//                                 const modelId = measurePoolHelper.getMeasureBusinessModelIdsByFieldId(fieldId)[0];
//                                 if (
//                                     usedBIBusinessModels[modelId] &&
//                                     !usedBIBusinessModels[modelId].fields.some(id => id === fieldId)
//                                 ) {
//                                     usedBIBusinessModels[modelId].fields.push(field);
//                                 }
//                             }
//                         });
//                     }
//                     break;
//                 }
//                 default:
//                     value = widget[key];
//             }
//             if (!BI.isEmpty(value)) {
//                 queryInfo[key] = value;
//             }
//         });
//
//         widget.queryInfo = {
//             ...widget.queryInfo,
//             ...queryInfo,
//             previewCalLimit: limit ?? templateHelper.getPreviewLimit(),
//         };
//
//         return BI.omit(widget, queryInfoKeys.concat(deleteKeys)) as any;
//     },
//     /**
//      * 获取默认过滤值
//      * @param filterType
//      * @param options
//      * @return {*}
//      */
//     getDefaultFilterValue: (filterType: number, options: Obj = {}) => {
//         switch (filterType) {
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BELONG_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_BELONG_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_TYPE.FORMULA:
//                 return {
//                     min: '',
//                     max: '',
//                     closeMin: true,
//                     closeMax: false,
//                 };
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.LARGE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.SMALL:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.LARGE_OR_EQUAL:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.SMALL_OR_EQUAL:
//                 return {
//                     type: BI.BICst.ANALYSIS_FILTER_NUMBER_VALUE.SETTLED,
//                     value: '',
//                 };
//             case BI.BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BELONG_STRING_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_BELONG_STRING_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BELONG_STRING_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BELONG_STRING_VALUE:
//                 return {
//                     type: BI.Selection.Multi,
//                     value: [],
//                 };
//             case BI.BICst.ANALYSIS_FILTER_STRING.CONTAIN:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_CONTAIN:
//             case BI.BICst.ANALYSIS_FILTER_STRING.BEGIN_WITH:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BEGIN_WITH:
//             case BI.BICst.ANALYSIS_FILTER_STRING.END_WITH:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_END_WITH:
//             case BI.BICst.ANALYSIS_FILTER_STRING.TOP_N:
//             case BI.BICst.ANALYSIS_FILTER_STRING.BOTTOM_N:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.EQUAL_TO:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_EQUAL_TO:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.TOP_N:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BOTTOM_N:
//             case BI.BICst.ANALYSIS_FILTER_DATE.TOP_N:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BOTTOM_N:
//             case BI.BICst.ANALYSIS_FILTER_DATE.CONTAIN:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_CONTAIN:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BEGIN_WITH:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BEGIN_WITH:
//             case BI.BICst.ANALYSIS_FILTER_DATE.END_WITH:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_END_WITH:
//                 return '';
//             case BI.BICst.ANALYSIS_FILTER_STRING.IS_NULL:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_NULL:
//             case BI.BICst.ANALYSIS_FILTER_DATE.IS_NULL:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_NULL:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.IS_NULL:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_NULL:
//                 return [];
//             case BI.BICst.ANALYSIS_FILTER_STRING.CONTAIN_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_CONTAIN_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.BEGIN_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.END_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BEGIN_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_END_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.TOP_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.BOTTOM_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.BELONG_STRING_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_STRING_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BELONG_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.EQUAL_TO_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_EQUAL_TO_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.LARGE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.SMALL_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.LARGE_OR_EQUAL_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.SMALL_OR_EQUAL_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.TOP_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BOTTOM_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.BELONG_STRING_VALUE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_NUMBER.NOT_BELONG_STRING_VALUE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.TOP_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BOTTOM_N_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BEGIN_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BEGIN_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.END_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_END_WITH_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.CONTAIN_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_CONTAIN_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BELONG_STRING_VALUE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BELONG_STRING_VALUE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BELONG_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_BELONG_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.EQUAL_TO_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.NOT_EQUAL_TO_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.LESS_THAN_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.MORE_THAN_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.BELONG_WIDGET_VALUE:
//                 return {
//                     parameterId: options.parameterId,
//                 };
//             case BI.BICst.ANALYSIS_FILTER_DATE.DATE_GROUP_BELONG_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.DATE_GROUP_NOT_BELONG_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.DATE_GROUP_LESS_THAN_DATE_WIDGET_VALUE:
//             case BI.BICst.ANALYSIS_FILTER_DATE.DATE_GROUP_MORE_THAN_DATE_WIDGET_VALUE:
//                 return {
//                     dateGroup: options.dateGroup,
//                     widgetParameterIdBean: {
//                         parameterId: options.parameterId,
//                     },
//                 };
//             default:
//                 // BI-118072 过滤值不要默认空对象，空对象会被后端反序列化为{type: 3}（或者其它），导致再次加载时显示不正确
//                 return null;
//         }
//     },
//
//     /**
//      * sql参数优先级：初次加载时，url的sql参数优先。修改过任意控件值后，控件的sql参数优先
//      * @param {Object} widget
//      */
//     setWidgetParameter: (widget: any, templateHelper: any) => {
//         widget.parameter = {};
//         BI.each(widget.widgetIdValueMap, (wId, valueMap: any) => {
//             BI.each(valueMap.parameterValue, (_, item: any) => {
//                 item?.values.forEach(value => {
//                     const { tableName, name, type: parameterType } = value;
//                     widget.parameter[BI.UUID()] = {
//                         type: BI.BICst.DESIGN.PARAMETER.WIDGET_ID,
//                         widgetId: wId,
//                         tableName,
//                         name,
//                         parameterType,
//                     };
//                 });
//             });
//         });
//
//         const urlParamsOfSql = {
//             ...templateHelper.getUrlParamsOfSql(),
//             ...BI.Providers.getProvider('bi.provider.widget.sql.filter').getWidegtSqlFilterParams(
//                 widget.sourceWId || widget.wId,
//                 templateHelper.getId()
//             ),
//         };
//         // BI-89059 url传不了null，只能是"null"。与产品沟通，这里舍弃掉"null"的场景，视为null
//         if (BI.isNotEmptyObject(urlParamsOfSql)) {
//             BI.each(urlParamsOfSql, (key, value: string) => {
//                 widget.parameter[key] = {
//                     type: BI.BICst.DESIGN.PARAMETER.URL,
//                     value: value === 'null' ? null : value,
//                 };
//             });
//         }
//     },
//     /**
//      * 构造一个组件
//      * @param {object} configuration 组件配置
//      * @param options
//      * @param {object} config 其他信息
//      * @return {object} 组件
//      */
//     _getGenerateWidget: (configuration: any, options: Obj = {}, config: Obj = {}) => {
//         const templateHelper: any = config.templateHelper;
//
//         const widget = {
//             bounds: {
//                 left: 0,
//                 top: 0,
//                 width: 0,
//                 height: 0,
//             },
//             wId: configuration.wId || BI.UUID(),
//             name: templateHelper.isWidgetExistById(configuration.wId)
//                 ? templateHelper.getWidgetHelper(configuration.wId).getPlainTextWidgetName()
//                 : `__StatisticWidget__${configuration.wId}`,
//             dimensions: configuration.dimensions || {},
//             dimensionGroups: configuration.dimensionGroups || {},
//             filter: configuration.filter || {},
//             fields: configuration.fields || [],
//             tableName: configuration.tableName,
//             type: configuration.type || BI.BICst.DESIGN.WIDGET.TABLE,
//             view: configuration.view || {},
//             value: configuration.value,
//             measures: configuration.measures,
//             resultFilter: configuration.resultFilter || [],
//             page: BI.isNull(configuration.page) ? -1 : configuration.page,
//             options,
//             config: BI.omit(config, ['templateHelper']),
//             reportId: templateHelper.getReportId(),
//             widgetIdValueMap: configuration.widgetIdValueMap,
//             globalFilter: templateHelper.getGlobalFilter(),
//             realData: true,
//             settings: configuration.settings || {},
//             widgetParameters: configuration.widgetParameters || [],
//             sourceWId: configuration.sourceWId,
//         };
//         CalculationUtils.setWidgetParameter(widget, templateHelper);
//
//         return widget;
//     },
//
//     /**
//      * 获取过滤组件经过计算的数据
//      * @param {string} targetWId 目标组件
//      * @param {TemplateHelper} templateHelper 目标组件
//      * @return {any[]} 经过计算的组件数据
//      */
//     getControlCalculations: (targetWId: string, templateHelper: any) => {
//         const filterValues: any[] = [];
//         let tableName: string[] = [];
//         const biBusinessModelIds: string[] = [];
//         // 控件
//         BI.each(templateHelper.getWidgets(), (id: string) => {
//             // 自己不添加自己的过滤条件
//             if (id === targetWId) {
//                 return;
//             }
//
//             const widgetHelper = templateHelper.getWidgetHelper(id);
//             if (!isControlWidgetByWidgetType(widgetHelper.getWidgetType())) {
//                 return;
//             }
//
//             // 不在控制范围内
//             if (!widgetHelper.isUnderControlRangeById(targetWId)) {
//                 return;
//             }
//
//             const type = widgetHelper.getWidgetType();
//             const value = widgetHelper.getValue();
//             const widgetName = widgetHelper.getPlainTextWidgetName();
//             const urlParams = templateHelper.getUrlParams();
//             const hasUrlParams =
//                 urlParams[widgetName] ||
//                 urlParams[widgetName + BI.BICst.URL_DATE_SUFFIX.START] ||
//                 urlParams[widgetName + BI.BICst.URL_DATE_SUFFIX.END];
//             if (isFilterValueNull(value) && !hasUrlParams) {
//                 return;
//             }
//
//             if (
//                 BI.contains(
//                     [BI.BICst.DESIGN.WIDGET.TREE, BI.BICst.DESIGN.WIDGET.TREE_LABEL, BI.BICst.DESIGN.WIDGET.TREE_LIST],
//                     type
//                 )
//             ) {
//                 filterValues.push({
//                     filterType: BI.BICst.ANALYSIS_FILTER_STRING.BELONG_WIDGET_VALUE,
//                     filterValue: {
//                         widgetId: id,
//                     },
//                 });
//             } else {
//                 if (BI.size(widgetHelper.getAllDimensions()) > 0) {
//                     let fType = '';
//                     if (!checkValueValid(type, value, hasUrlParams)) {
//                         return;
//                     }
//                     let filter = null;
//                     switch (type) {
//                         case BI.BICst.DESIGN.WIDGET.STRING:
//                         case BI.BICst.DESIGN.WIDGET.STRING_LIST:
//                         case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
//                             fType = BI.BICst.ANALYSIS_FILTER_STRING.BELONG_WIDGET_VALUE;
//                             filter = {
//                                 filterType: fType,
//                                 filterValue: {
//                                     widgetId: id,
//                                 },
//                             };
//                             break;
//                         case BI.BICst.DESIGN.WIDGET.SINGLE_SLIDER:
//                         case BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER:
//                         case BI.BICst.DESIGN.WIDGET.NUMBER:
//                         case BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN:
//                             fType = BI.BICst.ANALYSIS_FILTER_NUMBER.BELONG_WIDGET_VALUE;
//                             filter = {
//                                 filterType: fType,
//                                 filterValue: {
//                                     widgetId: id,
//                                 },
//                             };
//                             break;
//                         case BI.BICst.DESIGN.WIDGET.DATE_INTERVAL:
//                         case BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL:
//                         case BI.BICst.DESIGN.WIDGET.YEAR:
//                         case BI.BICst.DESIGN.WIDGET.MONTH:
//                         case BI.BICst.DESIGN.WIDGET.QUARTER:
//                         case BI.BICst.DESIGN.WIDGET.DATE:
//                         case BI.BICst.DESIGN.WIDGET.DATE_PANE:
//                         case BI.BICst.DESIGN.WIDGET.TIME_GROUP:
//                             fType = BI.BICst.ANALYSIS_FILTER_DATE.BELONG_WIDGET_VALUE;
//                             filter = {
//                                 filterType: fType,
//                                 filterValue: {
//                                     widgetId: id,
//                                 },
//                             };
//                             break;
//                         default:
//                             break;
//                     }
//                     BI.isNotNull(filter) && filterValues.push(filter);
//                 }
//             }
//
//             if (type === BI.BICst.DESIGN.WIDGET.GENERAL_QUERY) {
//                 if (BI.isNotNull(parseFilter(value, templateHelper))) {
//                     filterValues.push(value);
//                     // 只取和当前组件内表有关联关系的表，先前端处理 后期考虑复合过滤改为和其它控件一致的过滤结构
//                     const poolHelper = templateHelper.getPoolHelper();
//                     const targetWidgetTableName = templateHelper.getWidgetHelper(targetWId)?.getWidgetTableName();
//                     if (BI.isNotEmptyArray(targetWidgetTableName)) {
//                         tableName = widgetHelper
//                             .getWidgetTableName()
//                             .filter(
//                                 tableName =>
//                                     poolHelper.isTableConfExist(tableName) &&
//                                     (targetWidgetTableName.includes(tableName) ||
//                                         poolHelper.isTablesRelated([targetWidgetTableName[0], tableName]))
//                             );
//                     }
//                 }
//             }
//         });
//
//         return { filterValues, tableName, biBusinessModelIds };
//     },
//     /**
//      * 补充使用到的待分析区域字段配置
//      */
//     getWidgetCalculationMeasures: (widgetHelper: any) => {
//         const templateHelper = widgetHelper.getTemplateHelper();
//         let generalQueryUsedFieldIds: string[] = [];
//         // 获取复合过滤所使用的到的measures
//         // 复合过滤内的字段信息和目标组件放一起，不放在 widgetIdValueMap
//         const generaQuery = BI.find(
//             templateHelper.getWidgets(),
//             (_wId, widget) => widget.type === BI.BICst.DESIGN.WIDGET.GENERAL_QUERY
//         );
//         if (BI.isNotNull(generaQuery)) {
//             const generaQueryWidgetHelper = templateHelper.getWidgetHelper(generaQuery.wId);
//             generalQueryUsedFieldIds = generaQueryWidgetHelper.getAllUsedRelatedFieldIds();
//         }
//
//         const measuresMap: KeyMap<any> = {};
//         // 获取所有使用到的字段Id
//         const usedIds = generalQueryUsedFieldIds.concat(widgetHelper.getAllUsedRelatedFieldIds());
//
//         const setValidMeasure = (ids: string[]) => {
//             const measureHelper = widgetHelper.getMeasureHelper();
//             const isControl = widgetHelper.isControl();
//             ids.forEach(fieldId => {
//                 if (BI.has(measuresMap, fieldId)) {
//                     return;
//                 }
//
//                 const measure = measureHelper.getMeasure(fieldId);
//                 if (BI.isNotNull(measure) && measure.measureType !== MeasureType.PARAMETER) {
//                     // 控件过滤掉非新增字段
//                     if (isControl && ![MeasureType.BUSINESS_MODEL, MeasureType.NEW].includes(measure.measureType)) {
//                         return;
//                     }
//                     measuresMap[fieldId] = BI.deepClone(measure);
//                 }
//             });
//         };
//         setValidMeasure(usedIds);
//
//         BI.each(widgetHelper.getWidgetMeasures(), (_, widgetMeasure: any) => {
//             const { id, detailFilter, group, detailFilterUsedFieldIds } = widgetMeasure;
//             if (usedIds.includes(id)) {
//                 measuresMap[id] = {
//                     ...measuresMap[id],
//                     id,
//                     detailFilter,
//                     group: BI.deepClone(group),
//                 };
//                 detailFilterUsedFieldIds && setValidMeasure(detailFilterUsedFieldIds);
//             }
//         });
//
//         const allTableFields = templateHelper.getPoolHelper().getAllTableFields();
//
//         return BI.map(measuresMap, (mId: string, measure) => {
//             const mType = measure.type;
//             let realType = mType;
//
//             // jimmy todo: 初始化校验好类型
//             BI.some(allTableFields, (_, originField) => {
//                 const originFieldId = originField.id;
//                 const originFieldType = originField.type;
//                 if (mId === originFieldId) {
//                     // widgetMeasure 的 type 去掉了
//                     realType = realType ?? originFieldType;
//                     if (calcOriginalFieldType(mType) !== originFieldType) {
//                         realType = originFieldType;
//                     }
//
//                     return true;
//                 }
//                 // 复制的字段type改变
//                 if (measure.source === originFieldId) {
//                     if (
//                         calcOriginalFieldType(mType) !== calcOriginalFieldType(originFieldType) &&
//                         !isCalculateFieldByFieldType(mType)
//                     ) {
//                         realType = originFieldType;
//                     }
//
//                     return true;
//                 }
//             });
//
//             return {
//                 ...measure,
//                 type: realType,
//             };
//         });
//     },
//     /**
//      * 以当前模板环境构造一个widgetMap
//      * @private
//      * @return {object} 构造的WidgetMap
//      */
//     createWidgetIdValueMap: (templateHelper: any) => {
//         const widgetIdValueMap: KeyMap<any> = {};
//
//         BI.each(templateHelper.getWidgets(), (wId: string) => {
//             const widgetHelper = templateHelper.getWidgetHelper(wId);
//             const type = widgetHelper.getWidgetType();
//             if (isControlWidgetByWidgetType(type) && type !== BI.BICst.DESIGN.WIDGET.GENERAL_QUERY) {
//                 const widgetValue = widgetHelper.getResultWidgetValue();
//                 if (BI.contains([BI.BICst.DESIGN.WIDGET.DATE_INTERVAL, BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL], type)) {
//                     widgetIdValueMap[`${wId}_start`] = {
//                         type,
//                         value: {
//                             start: widgetValue.start,
//                         },
//                     };
//                     widgetIdValueMap[`${wId}_end`] = {
//                         type,
//                         value: {
//                             end: widgetValue.end,
//                         },
//                     };
//                 }
//                 // 只有带参数控件才需加filter
//                 const extraConfig: Obj = {};
//                 const widget = Fix.toJSON(widgetHelper.getWidget());
//                 if (widget.useParameter || widget.useWidgetParameter) {
//                     const filterValues = CalculationUtils.getControlCalculations(wId, templateHelper).filterValues;
//                     extraConfig.filter = {
//                         filterType: BI.BICst.ANALYSIS_FILTER_TYPE.AND,
//                         filterValue: filterValues,
//                     };
//                 }
//
//                 const adjustedWidget = CalculationUtils.adjustWidgetData(
//                     {
//                         ...widget,
//                         ...extraConfig,
//                         measures: CalculationUtils.getWidgetCalculationMeasures(widgetHelper),
//                         value: widgetValue,
//                     },
//                     templateHelper
//                 );
//                 delete adjustedWidget.queryInfo.globalFilter;
//                 widgetIdValueMap[wId] = adjustedWidget;
//             }
//         });
//
//         return widgetIdValueMap;
//     },
//     getControlWidgetDataByWidgetConfig: (
//         controlWidget: any,
//         success: any,
//         options: Obj,
//         config: Obj,
//         templateHelper: any
//     ) => {
//         const { filterValues, tableName } = CalculationUtils.getControlCalculations(controlWidget.wId, templateHelper);
//
//         const widgetConfig: {
//             widgetIdValueMap: Obj;
//             filter: Obj;
//             tableName: string[];
//         } = {
//             ...controlWidget,
//             tableName: BI.uniq(controlWidget.tableName.concat(tableName)),
//             filter: {
//                 filterType: BI.BICst.ANALYSIS_FILTER_TYPE.AND,
//                 filterValue: filterValues,
//             },
//             widgetIdValueMap: {},
//         };
//
//         BI.each(templateHelper.getWidgets(), (wId: string) => {
//             const type = templateHelper.getWidgetHelper(wId).getWidgetType();
//             if (isControlWidgetByWidgetType(type) && type !== BI.BICst.DESIGN.WIDGET.GENERAL_QUERY) {
//                 widgetConfig.widgetIdValueMap[wId] = BI.deepClone(templateHelper.getWidgetHelper(wId).getWidget());
//             }
//         });
//
//         CalculationUtils.getWidgetDataByWidgetInfo(widgetConfig, success, options, BI.extend({ templateHelper }, config));
//     },
//     /**
//      * 构造一个组件并获取展示信息
//      * @param {object} configuration 组件配置
//      * @param {function} callback
//      * @param {object} options 请求附带数据
//      * @param {object} config 其他信息
//      */
//     getWidgetDataByWidgetInfo: (configuration: any, callback: Function, options: Obj, config?: Obj) => {
//         if (BI.isNull(configuration.tableName)) {
//             return;
//         }
//         const templateHelper = config?.templateHelper;
//
//         const data = CalculationUtils._getGenerateWidget(
//             {
//                 ...configuration,
//                 widgetIdValueMap: CalculationUtils.createWidgetIdValueMap(templateHelper),
//             },
//             options,
//             config
//         );
//         const wId = configuration.wId;
//
//         if (options?.textOptions?.keywords || options?.treeOptions?.keyword) {
//             templateHelper.setRequestSource(wId, 'widget/data');
//         }
//
//         const source = templateHelper.getRequestSource(wId);
//         getWidgetData(data, {
//             templateHelper,
//             source,
//             needReqTableCache: config?.needReqTableCache,
//         })
//             .then(res => {
//                 callback(res);
//                 templateHelper.deleteRequestSource(wId);
//             })
//             .catch(() => {});
//     },
// })

export const Funct = {
    replaceLineBreaks(str: string, replacement: string = ' ') {
        return BI.isString(str) ? str.replace(/[\r\n]+/g, replacement) : str;
    }
}

/**
 * 根据关键字、已选值筛选过滤组件可选值并创建相应Object
 * @param {Array} valueArray 所有可选值
 * @param {Array} keywords 搜索关键字
 * @param {Array} selectedValues 已选值
 */
export function createControlWidgetItemsByData(
    valueArray: string[],
    keywords: string[],
    selectedValues: any[],
    isCustomValue: boolean
) {
    let searchResult: string[] = [];
    const result: any[] = [];
    console.log('hello world11111', BI.Func.replaceLineBreaks)
    if (BI.isEmptyArray(keywords) || !isCustomValue) {
        searchResult = valueArray;
    } else {
        BI.each(keywords, (_idx, keyword) => {
            const search = BI.Func.getSearchResult(valueArray, keyword);
            searchResult = searchResult.concat(search.match, search.find);
        });
    }
    BI.each(searchResult, (_idx, value) => {
        !BI.contains(selectedValues, value) &&
        result.push({
            text: BI.Func.replaceLineBreaks(value),
            value,
            title: value,
        });
    });
    console.log('result', result);
    return result;
}

export function setCssScale(el: Obj, scale: number) {
    el.element[0].style.setProperty('--layout-css-scale', scale);
    el.element[0].style.setProperty('--css-scale', scale);
}
export function setTransformScale(el: Obj, scale: number) {
    el.element.css({
        'transform-origin': 'top left',
        transform: `scale(${scale})`,
    });
}
