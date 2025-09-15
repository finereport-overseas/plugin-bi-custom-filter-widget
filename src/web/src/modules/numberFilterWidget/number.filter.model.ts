import { model, Model } from '../../core';
import { MeasureType } from "../../contsant";
import { isTargetNameField } from '../../utils';

@model()
export class ControlFilterModel extends Model<{
    types: {
        wId: string;
        dimensions: any;
        view: any;
        value: any;
        type: number;
        selectedTable: string[];
        dateIntervalValue: Obj;
        useParameter: boolean;
        useCustom: boolean;
        customValue: string[];
        templateHelper: any;
        refreshControlState: any;
        monoWidthDisplay: any;
        widgetTimeTags: any;
        selectedTimeTagIds: any;
        currentTimeTagId: any;
    };
    context: ControlFilterModel['context'];
}> {
    static xtype = 'bi.model.filter_control';

    state() {
        return {
            comboValue: null,
        };
    }

    context = <const>[
        'wId',
        'dimensions',
        'view',
        'value',
        'type',
        'name',
        'selectedTable',
        'useCustom',
        'useParameter',
        'customValue',
        'useDateInterval',
        'dateIntervalValue',
        'useOptionRange',
        'templateHelper',
        'refreshControlState',
        'monoWidthDisplay',
        'widgetTimeTags',
        'selectedTimeTagIds',
        'currentTimeTagId',
    ];

    created() {
        this.model.comboValue = this.model.value as any;
    }

    computed: any = {
        titles: () =>
            BI.map(this.model.view[BI.BICst.REGION.DIMENSION1], (_index, dId) => {
                const fieldId = this.model.dimensions[dId].fieldId;

                return this.model.templateHelper.getMeasurePoolHelper().getFieldNameById(fieldId);
            }),

        widgetHelper: () => this.model.templateHelper.getWidgetHelper(this.model.wId),

        widgetConfig: () => {
            const measurePoolHelper = this.model.templateHelper.getMeasurePoolHelper();
            const measureHelper = measurePoolHelper.getMeasureHelper();
            // 未保存时 dimensions 和 widget 不一样
            let fieldIds: string[] = [];
            BI.each(this.model.dimensions, (_, dimension) => {
                const { fieldId, sort } = dimension;

                fieldIds = [...fieldIds, fieldId, ...measureHelper.getAllUsedCalTargets(fieldId)];

                if (sort?.targetFieldId) {
                    fieldIds = [
                        ...fieldIds,
                        sort.targetFieldId,
                        ...measureHelper.getAllUsedCalTargets(sort.targetFieldId),
                    ];
                }
            });

            const generalQueryWid = BI.find(
                this.model.templateHelper.getWidgets(),
                (_i, widget) => widget.type === BI.BICst.DESIGN.WIDGET.GENERAL_QUERY
            )?.wId;
            if (generalQueryWid) {
                fieldIds = [
                    ...fieldIds,
                    ...this.model.templateHelper.getWidgetHelper(generalQueryWid).getAllUsedRelatedFieldIds(),
                ];
            }

            const measures: Measure[] = [];
            let generaTableNames: string[] = [];
            BI.each(BI.uniq(fieldIds), (_i, id) => {
                const measure = measureHelper.getMeasure(id);

                if (
                    BI.isNotNull(measure) &&
                    (measureHelper.isBusinessModelMeasure(measure) || [MeasureType.NEW].includes(measure.measureType))
                ) {
                    measures.push(measure);
                }

                const tableNames = measureHelper.getMeasureTableNames(id);

                if (tableNames) {
                    generaTableNames = generaTableNames.concat(tableNames);
                } else {
                    const tableName = isTargetNameField(id) ? '' : BI.Utils.getOriginTableNameById(id);

                    !BI.isEmptyString(tableName) && generaTableNames.push(tableName);
                }
            });

            const tableNames = this.model.selectedTable ?? this.model.widgetHelper?.getWidgetTableName();
            const relationTableNames = BI.flatten(
                this.model.templateHelper.getPoolHelper().getRelationModelByTableNames(tableNames)
            );

            return {
                wId: this.model.wId,
                dimensions: this.model.dimensions,
                view: this.model.view,
                value: this.model.value,
                type: this.model.type,
                tableName: BI.uniq(
                    BI.concat(
                        tableNames,
                        generaTableNames.filter(tableName => relationTableNames.includes(tableName))
                    )
                ),
                measures,
            };
        },

        disabled: () =>
            (BI.size(this.model.dimensions) <= 0 && !this.model.useParameter && !this.model.useCustom) ||
            !this.model.canPreview,

        dimensionStates: () => {
            const result: Obj = {};
            this.model.refreshControlState; // BI-104006 收集依赖
            BI.each(this.model.dimensions, (id, dimension) => {
                result[id] = this.model.templateHelper.getDimensionStateOfControlWidget(
                    this.model.type,
                    dimension.fieldId
                );
            });

            return result;
        },

        hasDimError: () => BI.some(this.model.dimensionStates, (_id, state) => state !== BI.BICst.FIELD_STATE.NORMAL),

        canPreview: () =>
            BI.every(
                this.model.dimensionStates,
                (_id, state) => state === BI.BICst.FIELD_STATE.NORMAL || state === BI.BICst.FIELD_STATE.DATA_PREVIEW
            ),

        warningTitle: () =>
            BI.i18nText(
                this.model.hasDimError ? 'BI-Design_Please_Fix_RedMark_Field' : 'BI-Basic_Please_Do_Detail_Setting'
            ),

        formatDateIntervalValue: () => {
            const date = BI.deepClone(this.model.dateIntervalValue) || {};
            let startValue = date.start && date.start.value; // 可选区间-开始日期
            let endValue = date.end && date.end.value; // 可选区间-结束日期
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.YEAR:
                    if (startValue) {
                        if (date.start.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            startValue.month = 1;
                            startValue.day = 1;
                        } else {
                            startValue = BI.BI.DynamicDateHelper.getCalculation(startValue);
                            startValue.setMonth(0);
                            startValue.setDate(1);
                        }
                    }
                    if (endValue) {
                        if (date.end.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            endValue.month = 12;
                            endValue.day = 31;
                        } else {
                            endValue = BI.DynamicDateHelper.getCalculation(endValue);
                            endValue.setMonth(11);
                            endValue.setDate(31);
                        }
                    }
                    break;
                case BI.BICst.DESIGN.WIDGET.MONTH:
                case BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL:
                    if (startValue) {
                        if (date.start.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            if (!startValue.month) {
                                startValue.month = 1;
                            }
                            startValue.day = 1;
                        } else {
                            startValue = BI.DynamicDateHelper.getCalculation(startValue);
                            startValue.setDate(1);
                        }
                    }
                    if (endValue) {
                        if (date.end.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            if (!endValue.month) {
                                endValue.month = 12;
                            }
                            const tmpDate = `${endValue.year}-${endValue.month}-01`;
                            endValue.day = BI.getLastDateOfMonth(
                                BI.getDate(Date.parse(tmpDate.replace(/-/g, '/')))
                            ).BI.getDate();
                        } else {
                            endValue = BI.getLastDateOfMonth(BI.DynamicDateHelper.getCalculation(endValue));
                        }
                    }
                    break;
                case BI.BICst.DESIGN.WIDGET.QUARTER:
                    if (startValue) {
                        if (date.start.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            if (!startValue.quarter) {
                                startValue.quarter = 1;
                            }
                            startValue.month = startValue.quarter * 3 - 2;
                            startValue.day = 1;
                        } else {
                            startValue = BI.DynamicDateHelper.getCalculation(startValue);
                            startValue.setDate(1);
                        }
                    }
                    if (endValue) {
                        if (date.end.type === BI.BICst.INTERVAL_DATE_TYPE.STATIC) {
                            if (!endValue.quarter) {
                                endValue.quarter = 4;
                            }
                            endValue.month = endValue.quarter * 3;
                            const tmpDate = `${endValue.year}-${endValue.month}-01`;
                            endValue.day = BI.getLastDateOfMonth(
                                BI.getDate(Date.parse(tmpDate.replace(/-/g, '/')))
                            ).BI.getDate();
                        } else {
                            endValue = BI.getLastDateOfMonth(BI.DynamicDateHelper.getCalculation(endValue));
                        }
                    }
                    break;
                default:
                    if (startValue && date.start.type === BI.BICst.INTERVAL_DATE_TYPE.DYNAMIC) {
                        startValue = BI.DynamicDateHelper.getCalculation(startValue);
                    }
                    if (endValue && date.end.type === BI.BICst.INTERVAL_DATE_TYPE.DYNAMIC) {
                        endValue = BI.DynamicDateHelper.getCalculation(endValue);
                    }
            }
            if (date.start) {
                date.start.value = startValue;
            }
            if (date.end) {
                date.end.value = endValue;
            }

            return date;
        },
    };

    actions = {
        /**
         * 小数点最多保留3位
         * @param value 数值
         */
        fixNumber: (value: number, isMax: boolean) => {
            if (!BI.isNumeric(value)) return value; // 非数字直接返回

            const num = parseFloat(value.toString()); // 转成数字

            const fixedStr = num.toFixed(20); // 转成完整小数
            const [_, decimalPart] = fixedStr.split('.');

            // 去掉小数末尾多余的0
            const cleanDecimal = decimalPart.replace(/0+$/, '');

            if (cleanDecimal.length > 3) {
                const fixed = num * 1000;

                return (isMax ? Math.ceil(fixed) : Math.floor(fixed)) / 1000;
            }

            return num;
        },

        setComboValue: (v: any) => {
            this.model.comboValue = v;
        },
    };
}
