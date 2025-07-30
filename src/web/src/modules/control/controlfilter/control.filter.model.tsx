import {
    isNotEmptyArray,
    size,
    map,
    ButtonGroup,
    each,
    some,
    remove,
    isEmptyArray,
    last,
    isNull,
    deepClone,
    isNotNull,
} from '@fui/core';
import { model, Model } from '../../../core/index';
import { addDimensions4Control } from '../utils';
import { DimensionItem } from '../pane/dimensionitem/dimensionitem'; // TODO Claire 整理一下把字段相关移到该文件夹内
import { ParamItem } from '../pane/paramitem/paramitem';
import { calcOriginalFieldType, isCalculateFieldByFieldType } from '../utils/index';
import { OriginDefaultValue, SupportCreateCalculateFieldTypeConstant } from '../contsant/index';

interface ControlFilterModelState {
    parameterRegionOpen: boolean;
    dropPlaceholderVisible: boolean;
    formulaStates: KeyMap<number>;
}

@model()
export class ControlFilterModel extends Model {
    static xtype = 'bi.custom.model.control.filter';

    state(): ControlFilterModelState {
        return {
            parameterRegionOpen: false,
            dropPlaceholderVisible: false,
            formulaStates: {},
        };
    }

    created() {
        this.model.parameterRegionOpen =
            this.model.useParameter &&
            isNotEmptyArray(this.model.parameterValue) &&
            isNotEmptyArray(this.model.parameterFields);
    }

    context = [
        'wId',
        'type',
        'view',
        'name',
        'value',
        'settings',
        'useCustom',
        'dimensions',
        'useParameter',
        'templateHelper',
        'parameterValue',
        'parameterFields',
        'rangeListRefresh',
        'selectedTable',
        'currentTimeTagId',
        'originDefaultValue',
    ] as const;

    childContext = ['formulaStates'] as const;

    watch = {
        viewRegion: {
            handler: () => {
                this.clearValue();
            },
        },

        dimensionItems: {
            handler: () => {
                if (size(this.model.dimensionItems) === 0 && size(this.model.parameterFields) !== 0) {
                    this.clearParameterFields();
                }
            },
            sync: true,
        },

        'dimensions.*': () => {
            this.checkFormulasValidation();
        },
    };

    computed = {
        viewRegion: () => this.model.view[BI.BICst.REGION.DIMENSION1],

        dimensionItems: () =>
            map(this.model.viewRegion, (_, dId) => (
                // VirtualGroup的item需要有key值
                <DimensionItem
                    dId={dId}
                    height={24}
                    key={dId}
                    templateHelper={this.model.templateHelper}
                    wId={this.model.wId}
                    attributes={{
                        dimensionId: dId,
                    }}
                />
            )),

        showParameterFieldsOption: (): boolean => {
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                    break;
                default:
                    return false;
            }

            return this.model.useParameter && isNotEmptyArray(this.model.parameterValue);
        },

        paramAvailable: (): boolean => isNotEmptyArray(this.model.dimensionItems),

        paramItems: () => map(this.model.parameterFields, (_index, paramField) => {
                const { fieldId } = paramField;

                return (
                    <ParamItem
                        height={24}
                        poolHelper={this.model.templateHelper.getPoolHelper()}
                        fieldId={fieldId}
                        attributes={{
                            fieldId,
                        }}
                    />
                );
            }),

        showParameterFieldsRegion: (): boolean =>
            this.model.showParameterFieldsOption && this.model.parameterRegionOpen,

        allowMultiTable: (): boolean => {
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.YEAR:
                case BI.BICst.DESIGN.WIDGET.MONTH:
                case BI.BICst.DESIGN.WIDGET.QUARTER:
                case BI.BICst.DESIGN.WIDGET.DATE:
                case BI.BICst.DESIGN.WIDGET.DATE_PANE:
                case BI.BICst.DESIGN.WIDGET.TIME_GROUP:
                case BI.BICst.DESIGN.WIDGET.DATE_INTERVAL:
                case BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL:
                case BI.BICst.DESIGN.WIDGET.NUMBER:
                case BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER:
                case BI.BICst.DESIGN.WIDGET.TREE:
                case BI.BICst.DESIGN.WIDGET.TREE_LABEL:
                case BI.BICst.DESIGN.WIDGET.TREE_LIST:
                    return true;
                case BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN:
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                default:
                    return !this.model.useParameter;
            }
        },

        chooseType: (): number => {
            switch (this.model.type) {
                case BI.BICst.DESIGN.WIDGET.YEAR:
                case BI.BICst.DESIGN.WIDGET.MONTH:
                case BI.BICst.DESIGN.WIDGET.QUARTER:
                case BI.BICst.DESIGN.WIDGET.DATE:
                case BI.BICst.DESIGN.WIDGET.DATE_PANE:
                case BI.BICst.DESIGN.WIDGET.DATE_INTERVAL:
                case BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL:
                case BI.BICst.DESIGN.WIDGET.TREE:
                case BI.BICst.DESIGN.WIDGET.TREE_LABEL:
                case BI.BICst.DESIGN.WIDGET.TREE_LIST:
                case BI.BICst.DESIGN.WIDGET.NUMBER:
                case BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER:
                case BI.BICst.DESIGN.WIDGET.TIME_GROUP:
                    return ButtonGroup.CHOOSE_TYPE_MULTI;
                case BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN:
                case BI.BICst.DESIGN.WIDGET.STRING:
                case BI.BICst.DESIGN.WIDGET.STRING_LIST:
                case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                default:
                    return this.model.useParameter ? ButtonGroup.CHOOSE_TYPE_SINGLE : ButtonGroup.CHOOSE_TYPE_MULTI;
            }
        },

        nameStyleType: () => this.model.settings?.nameStyleType,

        measurePoolHelper: () => this.model.templateHelper.getMeasurePoolHelper(),

        allFields: () => {
            const originalFields: any = this.model.templateHelper.getPoolHelper().getFieldsByTableNames(this.model.selectedTable).slice();
            this.model.measurePoolHelper
                .getMeasureHelper()
                .getMeasures()
                .forEach(m => {
                    const tableNames = this.model.measurePoolHelper.getTableNamesByFieldId(m.id);
                    if (tableNames.some(tableName => !this.model.selectedTable.includes(tableName))) {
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
                });

            return originalFields;
        },

        calcTargetMap: () => {
            const map: KeyMap<Obj> = {};
            const constant = SupportCreateCalculateFieldTypeConstant;

            each(this.model.allFields, (_, field: any) => {
                const { id } = field;
                some(constant, (_i, it) => {
                    if (field.type === it.type) {
                        map[id] = {
                            type: it.calType,
                            realType: field.type,
                            isAgg: this.model.measurePoolHelper.checkFieldIsAggByFId(id),
                            hasFilter: this.model.measurePoolHelper.checkFieldHasFilter(id),
                            freeAggregate: this.model.measurePoolHelper.checkCalcIsConstantByFId(id),
                            tableNames: this.model.measurePoolHelper.getTableNamesByFieldId(id),
                            formula: field.calculate?.value || null,
                        };

                        return true;
                    }
                });
            });

            return map;
        },
    };

    actions = {
        setParameterRegionOpen: () => {
            this.model.parameterRegionOpen = !this.model.parameterRegionOpen;
        },

        showDropPlaceholder: (v: boolean) => {
            this.model.dropPlaceholderVisible = v;
        },

        setView: (v: string[]) => {
            const view: any = {};
            view[BI.BICst.REGION.DIMENSION1] = v;
            this.model.view = view;
        },

        clearParameterFields: () => {
            this.model.parameterFields = [];
        },

        deleteDimensionByDId: (dId: string) => {
            Fix.del(this.model.dimensions, dId);
            remove(this.model.viewRegion, dId);
            if (isEmptyArray(this.model.viewRegion)) {
                this.clearValue();
                // 清空字段时默认值还原为当前值
                this.model.originDefaultValue = OriginDefaultValue.currentValue;
            }
            this.model.rangeListRefresh++;
        },

        resetSelectFieldState: () => {
            this.removeAllDimensions();
            this.clearParameterFields();
            this.model.rangeListRefresh++;
        },

        removeAllDimensions: () => {
            this.model.view[BI.BICst.REGION.DIMENSION1] = [];
            this.model.dimensions = {};
        },

        addToParameterFields: (fields: any) => {
            const field = last(fields);

            this.model.parameterFields.splice(0, 1, {
                fieldId: field.id,
            });
        },

        addToRegion: (fields: any, index: number, _isDimRegion: boolean) => {
            const dims = addDimensions4Control(fields, this.model.templateHelper);
            if (isEmptyArray(this.model.viewRegion)) {
                // 从空到第一个字段默认值还原为当前值
                this.model.originDefaultValue = OriginDefaultValue.currentValue;
            }
            if (this.model.chooseType === ButtonGroup.CHOOSE_TYPE_SINGLE) {
                const dim: { id: string } = last(dims);
                this.model.view[BI.BICst.REGION.DIMENSION1] = [dim.id];
                each(this.model.dimensions, dId => {
                    Fix.del(this.model.dimensions, dId);
                });
                this.model.dimensions = Fix.set(this.model.dimensions, dim.id, dim);
            } else {
                const idx = isNull(index) ? size(this.model.dimensions) : index;

                each(dims, (i, dim: { id: string }) => {
                    this.model.view[BI.BICst.REGION.DIMENSION1].splice(idx + i, 0, dim.id);
                    this.model.dimensions = Fix.set(this.model.dimensions, dim.id, dim);
                });
            }
            this.model.rangeListRefresh++;
        },

        setWidgetValue: (v: Obj, currentTimeTagId?: string) => {
            this.model.value = v;
            isNotNull(currentTimeTagId) && (this.model.currentTimeTagId = currentTimeTagId);
        },

        changeTitle: (v: { name: string; nameStyleType: number }) => {
            this.model.name = v.name;
            Fix.set(this.model.settings, 'nameStyleType', v.nameStyleType);
        },

        checkFormulasValidation: () => {
            const checkFieldIds: string[] = [];
            const setFormulaStates = (fieldId: string, formulaState: number) => {
                if (isNull(this.model.formulaStates[fieldId])) {
                    Fix.set(this.model.formulaStates, fieldId, formulaState);
                } else {
                    this.model.formulaStates[fieldId] = formulaState;
                }
            };

            each(this.model.dimensions, (_, dimension) => {
                const { fieldId } = dimension;
                if (this.model.measurePoolHelper.checkCalculationUnAuth(fieldId)) {
                    setFormulaStates(fieldId, BI.BICst.FIELD_STATE.NO_AUTH);
                } else if (!this.model.measurePoolHelper.getMeasureHelper().isCalculateFieldByFieldId(fieldId)) {
                    setFormulaStates(fieldId, BI.BICst.FIELD_STATE.NORMAL);
                } else {
                    checkFieldIds.push(fieldId);
                }
            });

            isNotEmptyArray(checkFieldIds) &&
                this.model.templateHelper
                    .checkCalculationsValidation(checkFieldIds, {
                        calcTargetMap: this.model.calcTargetMap,
                    })
                    .then((res: { formulaStates: KeyMap<number> }) => {
                        const { formulaStates } = res;
                        each(formulaStates, (fieldId: string, formulaState: number) => {
                            setFormulaStates(fieldId, formulaState);
                        });
                    });
        },
    };

    private clearValue() {
        if (this.model.useCustom) {
            // 使用自定义值列表时，字段的拖拽不清空选中值
            return;
        }
        switch (this.model.type) {
            case BI.BICst.DESIGN.WIDGET.STRING:
            case BI.BICst.DESIGN.WIDGET.STRING_LIST:
            case BI.BICst.DESIGN.WIDGET.TREE:
            case BI.BICst.DESIGN.WIDGET.TREE_LABEL:
            case BI.BICst.DESIGN.WIDGET.TREE_LIST:
            case BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER:
            case BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN:
            case BI.BICst.DESIGN.WIDGET.NUMBER:
            case BI.BICst.DESIGN.WIDGET.SINGLE_SLIDER:
            case BI.BICst.DESIGN.WIDGET.STRING_GROUP:
                this.model.value = null;
                break;
            case BI.BICst.DESIGN.WIDGET.TIME_GROUP:
            case BI.BICst.DESIGN.WIDGET.DATE_PANE:
            case BI.BICst.DESIGN.WIDGET.DATE_INTERVAL:
            case BI.BICst.DESIGN.WIDGET.YEAR:
            case BI.BICst.DESIGN.WIDGET.QUARTER:
            case BI.BICst.DESIGN.WIDGET.MONTH:
            case BI.BICst.DESIGN.WIDGET.DATE:
            default:
                break;
        }
    }
}
