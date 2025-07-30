import { AbstractFilterItem } from '@fui/materials';
import { shortcut, store } from '../../../../../../core';
import {
    ButtonGroup,
    SignEditor,
    TextValueDownListCombo,
    emptyFn,
    VerticalLayout,
    FloatLeftLayout,
    VerticalAdaptLayout,
    TextButton,
    Controller,
    Events,
    AbsoluteLayout,
    IconButton,
    isPositiveInteger,
    isEmptyString,
    extend,
} from '@fui/core';
import { FilterMultiSelect } from './multiselect';
import { DimensionStringModel } from './string.model';
import { DimensionStringItemConstant } from '../../../../contsant';
// 引入组件
// import { NumberNItem } from '@webui/components/widgets/filter/valueitem/number/numbern';
import { DimensionFilterLevel } from '../../../../contsant';

const constant = {
    LEFT_ITEMS_H_GAP: BI.BICst.FILTER_ITEM_RGAP,
    CONTAINER_HEIGHT: 40,
    BUTTON_HEIGHT: 30,
    COMBO_WIDTH: 120,
    FIELD_NAME_BUTTON_WIDTH: 90,
    TEXT_BUTTON_H_GAP: 0,
    INPUT_WIDTH: 200,
};

interface DimensionStringProps {
    extraCls: string;
    onDelete: Function;
    afterValueChange: Function;
    filterType: number;
    filterValue: null | Obj;
    dimension: any | null;
    tableName: string[];
    node: {
        set: Function;
        get: Function;
    };
    dId: string;
    id: string;
    templateHelper: any | null;
}

/**
 * 过滤控件——文本字段类型过滤条件
 */
@shortcut()
@store(DimensionStringModel, {
    props(this: DimensionString) {
        const { filterType, filterValue } = this.options;

        return {
            filterType,
            filterValue,
        };
    },
})
export class DimensionString extends AbstractFilterItem {
    static xtype = 'bi.design.control.dimension.filter.string';

    props: DimensionStringProps = {
        extraCls: 'bi-dimension-string-filter-item bi-filter-item bi-border-left bi-border-bottom',
        afterValueChange: emptyFn,
        onDelete: emptyFn,
        filterType: 1,
        filterValue: null,
        dimension: null,
        tableName: [],
        node: {
            set: emptyFn,
            get: emptyFn,
        },
        dId: '',
        id: '',
        templateHelper: null,
    };

    private model: DimensionStringModel['model'];
    private store: DimensionStringModel['store'];

    private filterWidget: FilterMultiSelect | SignEditor ;
    private filterWidgetContainer: ButtonGroup;
    private filterType: TextValueDownListCombo;

    watch = {
        filterType: (v: number) => {
            this.filterWidgetContainer.populate([this.refreshFilterWidget(v)]);
            this.setNodeData({
                filterType: v,
            });
            this.options.afterValueChange();
        },

        filterValue: (v: string | Obj) => {
            this.setNodeData({
                filterValue: v,
            });
            this.options.afterValueChange();
        },
    };

    render() {
        const { dimension, onDelete, id } = this.options;
        const fieldName = dimension?.name;

        return [
            <VerticalLayout scrolly={false}>
                <el lgap={10}>
                    <FloatLeftLayout rgap={constant.LEFT_ITEMS_H_GAP}>
                        <VerticalAdaptLayout height={constant.CONTAINER_HEIGHT}>
                            <TextButton
                                text={fieldName}
                                title={fieldName}
                                textAlign="left"
                                cls="filter-item-name bi-font-bold"
                                height={constant.BUTTON_HEIGHT}
                                hgap={constant.TEXT_BUTTON_H_GAP}
                                warningTitle={BI.i18nText('BI-Basic_Field_Cannot_Find')}
                                $testId="bi-control-widget-string-filter-item-click"
                                listeners={[
                                    {
                                        eventName: Controller.EVENT_CHANGE,
                                        action: () => {
                                            this.fireEvent(Controller.EVENT_CHANGE, Events.CLICK, '', this);
                                        },
                                    },
                                ]}
                            />
                        </VerticalAdaptLayout>
                        <VerticalAdaptLayout height={constant.CONTAINER_HEIGHT}>
                            <el rgap={constant.LEFT_ITEMS_H_GAP}>
                                <TextValueDownListCombo
                                    simple
                                    $value="combo"
                                    value={this.model.filterType}
                                    width={constant.COMBO_WIDTH}
                                    height={constant.BUTTON_HEIGHT}
                                    warningTitle={fieldName + BI.i18nText('BI-Conf_Filter_Type_Cannot_Find')}
                                    items={DimensionStringItemConstant}
                                    $testId="bi-design-widget-control-dimension-filter-string"
                                    ref={ref => {
                                        this.filterType = ref;
                                    }}
                                    listeners={[
                                        {
                                            eventName: TextValueDownListCombo.EVENT_CHANGE,
                                            action: () => {
                                                this.store.setFilterType(this.filterType.getValue()[0] as number);
                                            },
                                        },
                                    ]}
                                />
                            </el>
                            <el rgap={BI.BICst.FILTER_ITEM_LAST_RGAP}>
                                <ButtonGroup
                                    layouts={<FloatLeftLayout />}
                                    ref={ref => {
                                        this.filterWidgetContainer = ref;
                                    }}
                                >
                                    {this.refreshFilterWidget(this.model.filterType, this.model.filterValue)}
                                </ButtonGroup>
                            </el>
                        </VerticalAdaptLayout>
                    </FloatLeftLayout>
                </el>
            </VerticalLayout>,
            <AbsoluteLayout>
                <el top={12} right={10}>
                    <IconButton
                        cls="delete-font delete-button"
                        listeners={[
                            {
                                eventName: Controller.EVENT_CHANGE,
                                action: () => {
                                    this.fireEvent(Controller.EVENT_CHANGE, Events.DESTROY, id, this);
                                    onDelete(id);
                                },
                            },
                        ]}
                    />
                </el>
            </AbsoluteLayout>,
        ];
    }

    private refreshFilterWidget(filterType: number, initData?: { type: number; value: Array<Obj> }) {
        switch (filterType) {
            case BI.BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE:
            case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_VALUE:
                return this.createStringBelongCombo(initData);
            case BI.BICst.ANALYSIS_FILTER_STRING.CONTAIN:
            case BI.BICst.ANALYSIS_FILTER_STRING.NOT_CONTAIN:
            case BI.BICst.ANALYSIS_FILTER_STRING.BEGIN_WITH:
            case BI.BICst.ANALYSIS_FILTER_STRING.END_WITH:
            case BI.BICst.ANALYSIS_FILTER_STRING.NOT_BEGIN_WITH:
            case BI.BICst.ANALYSIS_FILTER_STRING.NOT_END_WITH:
                return this.createStringInput(initData);
            case BI.BICst.ANALYSIS_FILTER_STRING.TOP_N:
            case BI.BICst.ANALYSIS_FILTER_STRING.BOTTOM_N:
                return this.createNInput(initData);
            case BI.BICst.ANALYSIS_FILTER_STRING.IS_NULL:
            case BI.BICst.ANALYSIS_FILTER_STRING.NOT_NULL:
            default:
                return {};
        }
    }

    private createStringBelongCombo(initData: { type: number; value: Array<Obj> } | undefined) {
        const { dimension, tableName, templateHelper } = this.options;

        return (
            <FilterMultiSelect
                value={initData}
                $testId="bi-design-control-select-dimension-data-combo"
                dimension={dimension}
                tableName={tableName}
                width={constant.INPUT_WIDTH}
                height={constant.BUTTON_HEIGHT}
                templateHelper={templateHelper}
                ref={ref => {
                    this.filterWidget = ref;
                }}
                listeners={[
                    {
                        eventName: FilterMultiSelect.EVENT.CONFIRM,
                        action: () => {
                            this.store.setFilterValue(this.filterWidget.getValue());
                        },
                    },
                ]}
            />
        );
    }

    private createStringInput(initData: { type: number; value: Array<Obj> } | undefined) {
        return (
            <SignEditor
                simple
                allowBlank
                value={initData}
                width={constant.INPUT_WIDTH - 2}
                height={constant.BUTTON_HEIGHT - 2}
                $value="bi-condition-operator-input"
                cls="condition-operator-input bi-border-bottom"
                title={() => this.filterWidget?.getValue()}
                ref={ref => {
                    this.filterWidget = ref;
                }}
                listeners={[
                    {
                        eventName: SignEditor.EVENT_CHANGE,
                        action: () => {
                            this.store.setFilterValue(this.filterWidget.getValue());
                        },
                    },
                ]}
            />
        );
    }

    private createNInput(initData: string) {
        return {
            type: 'bi.filter.item.number_n',
            width: 180,
            height: 28,
            value: initData,
            validationChecker: (v: any) => isPositiveInteger(v) || isEmptyString(v),
            ref: (ref: any) => {
                this.filterWidget = ref;
            },
            listeners: [
                {
                    eventName: 'EVENT_CHANGE',
                    action: () => {
                        this.store.setFilterValue(this.filterWidget.getValue());
                    },
                },
            ],
        };
    }

    private setNodeData(v: Obj) {
        const { node } = this.options;
        node.set('data', extend(node.get('data'), v));
    }

    private getFilterLevel() {
        if (
            this.model.filterType === BI.BICst.ANALYSIS_FILTER_STRING.TOP_N ||
            this.model.filterType === BI.BICst.ANALYSIS_FILTER_STRING.BOTTOM_N
        ) {
            return DimensionFilterLevel.SECOND;
        }

        return DimensionFilterLevel.FIRST;
    }

    getValue() {
        const { dId } = this.options;

        return {
            targetId: dId,
            filterType: this.model.filterType,
            filterValue: this.model.filterValue,
            filterLevel: this.getFilterLevel(),
        };
    }
}
