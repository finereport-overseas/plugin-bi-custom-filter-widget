import {
    contains,
    deepClone,
    each,
    find,
    has,
    indexOf,
    isEmpty,
    isEmptyArray,
    isEqual,
    isNotEmptyArray,
    isNotEmptyString,
    isNotNull,
    map,
    some,
    uniq,
    findIndex
} from '@fui/core';
import { Model, model } from '../../../../core/index';
import { CommonUtils } from '../../utils';
import {
    calcOriginalFieldType,
    getTipTextByFieldState,
    isCalculateFieldByFieldType,
} from '../../utils/index';
import { CalculationUtils } from '../../utils';

import { isFieldValid } from '../../utils';
import { FieldState, WidgetModelType } from '../../contsant';

interface ChildrenItem {
    text: string;
    title: string;
    $testId: string;
    value: string;
    cls: string;
}

interface DimensionItemModelStatus {
    name: string;
    fields: any;
    sourceTableDisplayName: string;
}

@model()
export class DimensionItemModel extends Model {
    static xtype = 'bi.model.component.select.control_pane.dimension_item';

    state(): DimensionItemModelStatus {
        return {
            name: '',
            fields: [],
            sourceTableDisplayName: '',
        };
    }

    created() {
        this.initFieldData();
    }

    context = ['widget', 'dimensions', 'view', 'type', 'sort', 'value', 'rangeListRefresh', 'formulaStates'] as const;

    computed = {
        selectedTable: () =>
            this.options.templateHelper.getMeasurePoolHelper().getTableNamesByFieldId(this.model.currentFieldId),

        isModelField: () =>
            this.options.templateHelper
                .getMeasurePoolHelper()
                .getMeasureHelper()
                .isBusinessModelMeasureById(this.model.currentFieldId),

        selectedBusinessModel: () =>
            this.options.templateHelper
                .getMeasurePoolHelper()
                .getMeasureBusinessModelIdsByFieldId(this.model.currentFieldId),

        fieldNameMap: () => {
            const map: KeyMap<string> = {};
            const { templateHelper } = this.options;
            each(this.model.fields, (_index, field) => {
                map[field.id] = templateHelper.getMeasurePoolHelper().getFieldNameById(field.id);
            });

            return map;
        },

        dimension: () => {
            const { dId } = this.options;

            return this.model.dimensions[dId] || {};
        },

        currentFieldId: () => this.model.dimension.fieldId,

        displayName: () => {
            const { templateHelper } = this.options;

            return (
                this.model.fieldNameMap[this.model.currentFieldId] ??
                this.model.dimension.name ??
                templateHelper.getMeasurePoolHelper().getFieldNameById(this.model.dimension.fieldId)
            );
        },

        tipText: () =>
            `${this.model.displayName}\n${
                this.model.isModelField
                    ? BI.i18nText('BI-Conf_Source_Business_Model_Colon')
                    : BI.i18nText('BI-Design_Source_Table')
            }${this.model.sourceTableDisplayName}`,

        formulaState: () => this.model.formulaStates[this.model.currentFieldId] || FieldState.NORMAL,

        formulaValid: () =>
            [BI.BICst.FIELD_STATE.NORMAL, FieldState.DETAIL_WINDOW_IN_ANALYSIS].includes(this.model.formulaState),

        nameState: () => {
            const { templateHelper } = this.options;

            return templateHelper.getDimensionStateOfControlWidget(this.model.type, this.model.currentFieldId);
        },

        nameValid: () => this.model.nameState === FieldState.NORMAL && this.model.formulaValid,

        nameMarkCls: () => (this.model.nameValid ? '' : ' marked-red'),

        nameTipType: () => (this.model.nameValid ? 'success' : 'warning'),

        nameWarningText: () => {
            const getTipText = (stateText: string) => {
                if (isNotEmptyString(this.model.sourceTableDisplayName)) {
                    return `${stateText}\n${BI.i18nText('BI-Design_Source_Table')}${this.model.sourceTableDisplayName}`;
                }

                return stateText;
            };

            switch (this.model.formulaState) {
                case FieldState.NO_AUTH:
                    return getTipText(BI.i18nText('BI-Basic_Field_No_Auth'));
                case FieldState.FIELD_MISS:
                    return getTipText(BI.i18nText('BI-Design_Used_Target_Missing'));
                case FieldState.WRONG_FORMULA:
                    return getTipText(BI.i18nText('BI-Basic_Formula_Invalid'));
                case FieldState.FIELD_TYPE_ERROR:
                    return getTipText(BI.i18nText('BI-Conf_Field_Type_Changed'));
                default:
            }

            return getTipText(getTipTextByFieldState(this.model.nameState));
        },

        hasSortOption: () => {
            switch (this.model.type) {
                // 如果还有测试让你改这个，和他们讲文档还没更新，有问题找交互
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                case BI.BICst.DESIGN.WIDGET.TREE:
                case BI.BICst.DESIGN.WIDGET.TREE_LABEL:
                case BI.BICst.DESIGN.WIDGET.TREE_LIST:
                    return true;
                default:
                    return false;
            }
        },

        hasFilterOption: () => {
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                case BI.BICst.DESIGN.WIDGET.TREE:
                case BI.BICst.DESIGN.WIDGET.TREE_LABEL:
                case BI.BICst.DESIGN.WIDGET.TREE_LIST:
                    return true;
                default:
                    return false;
            }
        },

        // 文本类的非第一个dimension不可编辑，只能删除
        isEditable: () => {
            const { dId } = this.options;
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                    return indexOf(this.model.view[BI.BICst.REGION.DIMENSION1], dId) === 0;
                default:
                    return true;
            }
        },

        items: () => {
            const items: Array<Obj> = [];
            if (this.model.nameValid) {
                if (this.model.hasSortOption && isNotEmptyArray(this.model.childrenItems)) {
                    items.push([
                        {
                            el: {
                                text: BI.i18nText('BI-Basic_Ascend'),
                                value: BI.BICst.WIDGET_OPERATOR.ASC,
                                $testId: 'bi-component-select-control-pane-dimension-item-sort',
                                disabled: !this.model.isEditable,
                                warningTitle: BI.i18nText('BI-Design_Setting_Not_Enabled_For_Not_First_Field'),
                                iconCls1: 'dot-e-font',
                            },
                            children: map(this.model.childrenItems, (_index, childItem: ChildrenItem) => {
                                return {
                                    $value: () => `${childItem.text}_ascend`,
                                    ...childItem,
                                };
                            }),
                        },
                        {
                            el: {
                                text: BI.i18nText('BI-Basic_Descend'),
                                $testId: 'bi-component-select-control-pane-dimension-item-sort',
                                value: BI.BICst.WIDGET_OPERATOR.DESC,
                                disabled: !this.model.isEditable,
                                warningTitle: BI.i18nText('BI-Design_Setting_Not_Enabled_For_Not_First_Field'),
                                iconCls1: 'dot-e-font',
                            },
                            children: map(this.model.childrenItems, (_index, childItem: ChildrenItem) => {
                                return {
                                    $value: () => `${childItem.text}_descend`,
                                    ...childItem,
                                };
                            }),
                        },
                        {
                            text: BI.i18nText('BI-Design_Custom_Sort_Detail'),
                            $testId: 'bi-component-select-control-pane-dimension-item-custom-sort',
                            value: BI.BICst.WIDGET_OPERATOR.CUSTOM_SORT,
                            cls: 'dot-e-font',
                            disabled: !this.model.isEditable,
                            warningTitle: BI.i18nText('BI-Design_Setting_Not_Enabled_For_Not_First_Field'),
                        },
                    ]);
                }
                if (this.model.hasFilterOption) {
                    items.push([
                        {
                            text: BI.i18nText('BI-Design_Filter'),
                            $testId: 'bi-component-select-control-pane-dimension-item-combo-filter',
                            value: BI.BICst.WIDGET_OPERATOR.FILTER,
                            disabled: !this.model.isEditable,
                            warningTitle: BI.i18nText('BI-Design_Setting_Not_Enabled_For_Not_First_Field'),
                            cls: 'widget-filter-font',
                        },
                    ]);
                }
            }
            items.push([
                {
                    text: BI.i18nText('BI-Basic_Delete'),
                    cls: 'delete-font',
                    $testId: 'bi-component-select-control-pane-dimension-item-combo-delete',
                    value: BI.BICst.WIDGET_OPERATOR.DELETE,
                },
            ]);

            return items;
        },

        childrenItems: () => {
            const { templateHelper } = this.options;
            const items: Array<ChildrenItem> = [];
            each(this.model.fields, (_index, field) => {
                const text = CommonUtils.getFieldDisplayName(field);
                const sourceTableTip = `\n${templateHelper
                    .getMeasurePoolHelper()
                    .getSourceResourceTitleByFieldId(field.id)}`;
                const title = `${text}${sourceTableTip}`;
                const item = {
                    text,
                    title,
                    $testId: 'bi-component-select-control-pane-dimension-item-sort-item',
                    value: field.id,
                    cls: 'dot-e-font',
                };

                field.id === this.model.currentFieldId ? items.unshift(item) : items.push(item);
            });

            return items;
        },

        showFilter: () => (this.model.isEditable ? !isEmpty(this.model.dimension.filter) : false),
    };

    actions = {
        getData: (callback: Function) => {
            const { templateHelper } = this.options;
            CalculationUtils.getDimensionDataByDimension(
                this.model.isModelField ? this.model.selectedBusinessModel : this.model.selectedTable,
                this.model.dimension,
                {
                    templateHelper,
                    isModelField: this.model.isModelField,
                }
            ).then((items: string[]) => {
                callback(items);
            });
        },

        deleteDimension: () => {
            const { dId } = this.options;

            this.deleteDimensionByDId(dId);
            this.model.rangeListRefresh++;
        },

        setDimensionSort: (sort: { details: string[]; type: number }) => {
            if (has(this.model.dimension, 'sort')) {
                Fix.set(this.model.dimension, 'sort', sort);
            } else {
                this.model.dimension.sort = sort;
            }
        },

        setFilter: (filter: Obj) => {
            if (!has(this.model.dimension, 'filter')) {
                Fix.set(this.model.dimension, 'filter', filter);
            } else {
                this.model.dimension.filter = filter;
            }
        },

        updateDimensionName: () => {
            const { dId } = this.options;
            const name = this.model.fieldNameMap[this.model.currentFieldId];

            this.model.name = name;

            if (isNotNull(name) && isNotEmptyString(name)) {
                this.model.dimensions[dId].name = name;
            }
        },
    };

    private deleteDimensionByDId(did: string) {
        Fix.del(this.model.dimensions, did);
        isEmpty(this.model.dimensions) && (this.model.value = null);
        const index = findIndex(this.model.view[BI.BICst.REGION.DIMENSION1], (_index: number, dimensionId: string) => dimensionId === did);

        if (index === -1) {
            return;
        }

        this.model.view[BI.BICst.REGION.DIMENSION1].splice(index, 1);
    }

    // 判断打开的组件是否是数值过滤组件或者复合过滤组件。如果是，则判断当前字段是否是引用字段，如果是，则需要删除该字段

    private initFieldData() {
        const { dId, templateHelper } = this.options;
        const poolHelper = templateHelper.getPoolHelper();
        this.createFields();
        this.checkSortAvailable(this.model.fields);
        this.updateDimensionName();
        const fieldId = find(this.model.dimensions, (_i, dimension: Obj) => dimension.id === dId)!.fieldId;
        const tableNames = templateHelper.getMeasurePoolHelper().getTableNamesByFieldId(fieldId);

        const businessModelIds = templateHelper.getMeasurePoolHelper().getMeasureBusinessModelIdsByFieldId(fieldId);

        this.model.sourceTableDisplayName =
            tableNames.length === 1
                ? poolHelper.getTableTransferName(tableNames[0])
                : businessModelIds.length === 1
                    ? poolHelper.getBusinessModelTransferName(businessModelIds[0])
                    : BI.i18nText('BI-Design_Cross_Table_Field');
    }

    private createFields() {
        const { templateHelper } = this.options;
        const poolHelper = templateHelper.getPoolHelper();
        const measurePoolHelper = templateHelper.getMeasurePoolHelper();
        const measureHelper = measurePoolHelper.getMeasureHelper();
        const currentField = measurePoolHelper.getFieldById(this.model.currentFieldId);
        // 用主题外单表时，表就是主题外的那张单表
        const isOutSubjectOneTable = currentField?.measureModel && currentField?.measureModel.type === WidgetModelType.OUT_SUBJECT && currentField?.measureModel.tableNames.length === 1;

        const tableNames: string[] = isOutSubjectOneTable ? currentField?.measureModel.tableNames : measurePoolHelper.getTableNamesByFieldId(this.model.currentFieldId);

        const isModelField = measureHelper.isBusinessModelMeasureById(this.model.currentFieldId);
        const modelId = isModelField
            ? measurePoolHelper.getMeasureBusinessModelIdsByFieldId(this.model.currentFieldId)?.[0]
            : '';

        const relationTables: string[] = tableNames.reduce(
            (result: string[], tableName) => result.concat(poolHelper.getRelationMap()[tableName]),
            tableNames
        );
        const engineType = measurePoolHelper.getEngineTypeByFieldId(this.model.currentFieldId);
        const originalFields: any = poolHelper
            .getFieldsByTableNames(uniq(relationTables))
            .filter((field: any) => field.type !== BI.BICst.COLUMN.COUNTER)
            .slice();

        measureHelper.getMeasures().forEach((m: any) => {
            if (m.type === BI.BICst.COLUMN.COUNTER) {
                return;
            }

            const tableNames: string[] = measurePoolHelper.getTableNamesByFieldId(m.id);
            if (isNotEmptyArray(tableNames)) {
                if (tableNames.some((tableName: string) => !relationTables.includes(tableName))) {
                    return;
                }
                // 跨表字段引擎不一致时不展示
                if (isEmptyArray(tableNames) && measurePoolHelper.getEngineTypeByFieldId(m.id) !== engineType) {
                    return;
                }
                const measure = deepClone(m);
                const overwrite = some(originalFields, (_, oField) => {
                    if (measure.id === oField.id) {
                        // 原始字段取原始类型
                        return true;
                    }
                    // 复制的字段type改变
                    if (measure.source === oField.id) {
                        if (
                            calcOriginalFieldType(measure.type) !== calcOriginalFieldType(oField.type) &&
                            !isCalculateFieldByFieldType(measure.type)
                        ) {
                            measure.type = oField.type;
                        }
                    }
                });
                if (overwrite) {
                    return;
                }
                originalFields.push(measure);
            }

            if (isModelField && isEqual(measurePoolHelper.getMeasureBusinessModelIdsByFieldId(m.id) || [], [modelId])) {
                const measure = deepClone(m);
                measure.transferName ??= measure.name;
                originalFields.push(measure);
            }
        });

        this.model.fields = CommonUtils.getSortedFields(
            originalFields.filter(field => isFieldValid(field, templateHelper)),
            'transferName'
        );
    }

    private checkSortAvailable(fields: any) {
        const sort = this.model.dimension.sort;

        if (sort.type === BI.BICst.DESIGN.SORT.FILTER_CUSTOM) {
            return;
        }

        const fIds = map(fields, 'id');

        if (contains(fIds, sort.targetFieldId)) {
            return;
        }

        this.setDimensionSort({
            ...sort,
            targetFieldId: this.model.currentFieldId,
        });
    }
}
