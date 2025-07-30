import './dimensionitem.less';
import './drag.capsule.less';
import { shortcut, store } from '../../../../core';
import {
    has,
    UUID,
} from '@fui/core';
import { DimensionItemModel } from './dimensionitem.model';
import { DimensionItemFilter } from './filter/dimensionitem.filter';

const constants = {
    DIMENSION_BUTTON_HEIGHT: 20,
};

interface DimensionItemProps {
    baseCls: string;
    $testId: string;
    $scope: Function;
    dId: string;
    wId: string;
    height: number;
    templateHelper: any | null;
}

// @ts-ignore
@shortcut()
@store(DimensionItemModel, {
    props(this: DimensionItem) {
        const { dId, wId, templateHelper } = this.options;

        return {
            dId,
            wId,
            templateHelper,
        };
    },
})
export class DimensionItem extends BI.Widget {
    static xtype = 'bi.component.select.control_pane.dimension_item';

    props: DimensionItemProps = {
        baseCls: 'bi-component-select-control-pane-dimension-item region-dimension-button bi-capsule-border',
        $testId: 'bi-component-select-control-pane-dimension-item',
        $scope: () => this.model.displayName,
        dId: '',
        wId: '',
        height: constants.DIMENSION_BUTTON_HEIGHT,
        templateHelper: null,
    };

    private model: DimensionItemModel['model'];
    private store: DimensionItemModel['store'];

    private filterIcon: BI.IconButton;
    //private sortCenter: CustomSort;
    private filterCenter: DimensionItemFilter;
    private list: BI.DownListCombo;
    private name: BI.Label;
    private customSort: any

    watch = {
        showFilter: () => {
            this.filterIcon.setVisible(this.model.showFilter);
        },

        nameTipType: () => {
            this.name.setTipType(this.model.nameTipType);
        },
    };

    render() {
        const { height } = this.options;

        return (
            <BI.HorizontalLayout height={height}>
                <BI.VerticalAdaptLayout hgap={5} height={height}>
                    <BI.Label
                        cls={() => `field-name${this.model.nameMarkCls}`}
                        text={this.model.displayName}
                        tipType={this.model.nameTipType}
                        title={() => this.model.tipText}
                        warningTitle={() => this.model.nameWarningText}
                        ref={ref => {
                            this.name = ref;
                        }}
                    />
                    <BI.IconButton
                        width={15}
                        cls="widget-filter-font"
                        invisible={!this.model.showFilter}
                        title={BI.i18nText('BI-Conf_Filter')}
                        handler={() => {
                            this.createFilter();
                        }}
                        ref={ref => {
                            this.filterIcon = ref;
                        }}
                    />
                    <BI.DownListCombo
                        stopPropagation
                        cls="bi-combo-state"
                        iconCls="capsule-combo-down icon-size-12"
                        $testId="bi-component-select-control-pane-dimension-item-combo"
                        items={this.model.items}
                        isDefaultInit={false}
                        width={16}
                        height={16}
                        ref={ref => {
                            this.list = ref;
                        }}
                        listeners={[
                            {
                                eventName: BI.DownListCombo.EVENT_CHANGE,
                                action: (v, childValue) => {
                                    this.operate(v, childValue);
                                },
                            },
                            {
                                eventName: BI.DownListCombo.EVENT_SON_VALUE_CHANGE,
                                action: (childValue, v) => {
                                    this.operate(v, childValue);
                                },
                            },
                            {
                                eventName: BI.DownListCombo.EVENT_BEFORE_POPUPVIEW,
                                action: () => {
                                    this.list.populate(this.model.items);
                                    this.list.setValue(this.valueGetter());
                                },
                            },
                        ]}
                    />
                </BI.VerticalAdaptLayout>
            </BI.HorizontalLayout>
        );
    }

    private valueGetter() {
        return [this.assertSort()];
    }

    private assertSort() {
        if (!this.model.hasSortOption) {
            return {};
        }

        const operator = BI.BICst.WIDGET_OPERATOR;

        if (!has(this.model.dimension, 'sort')) {
            // 现在添加dimension时默认会添加自身的排序，所以这个判断可能不必要
            this.store.setDimensionSort({
                type: BI.BICst.DESIGN.SORT.FILTER_ASC,
                targetFieldId: this.model.currentFieldId,
            });

            return {
                value: operator.ASC,
                childValue: this.model.currentFieldId,
            };
        }

        switch (this.model.dimension.sort.type) {
            case BI.BICst.DESIGN.SORT.FILTER_CUSTOM:
                return {
                    value: operator.CUSTOM_SORT,
                };
            case BI.BICst.DESIGN.SORT.DESC:
                return {
                    value: operator.DESC,
                    childValue: this.model.currentFieldId,
                };
            case BI.BICst.DESIGN.SORT.FILTER_ASC:
                return {
                    value: operator.ASC,
                    childValue: this.model.dimension.sort.targetFieldId,
                };
            case BI.BICst.DESIGN.SORT.FILTER_DESC:
                return {
                    value: operator.DESC,
                    childValue: this.model.dimension.sort.targetFieldId,
                };
            case BI.BICst.DESIGN.SORT.ASC:
            default:
                return {
                    value: operator.ASC,
                    childValue: this.model.currentFieldId,
                };
        }
    }

    private operate(v: number, childValue: string) {
        const operator = BI.BICst.WIDGET_OPERATOR;
        switch (v) {
            case operator.DELETE:
                this.store.deleteDimension();
                break;
            case operator.ASC:
                this.store.setDimensionSort({
                    type: BI.BICst.DESIGN.SORT.FILTER_ASC,
                    targetFieldId: childValue,
                });
                break;
            case operator.DESC:
                this.store.setDimensionSort({
                    type: BI.BICst.DESIGN.SORT.FILTER_DESC,
                    targetFieldId: childValue,
                });
                break;
            case operator.CUSTOM_SORT:
                this.createCustomSortPopover();
                break;
            case operator.FILTER:
                this.createFilter();
                break;
            default:
                break;
        }
    }

    private createCustomSortPopover() {
        const id = UUID();
        const { dId, wId, templateHelper } = this.options;
        BI.Popovers.create(
            id,
            <BI.BarPopover
                header={BI.i18nText('BI-Design_Custom_Sort')}
                container={`#${templateHelper?.getId()}`}
                body={{
                    type: 'bi.design.widget.detail.dimension.custom_sort',
                    dId: dId,
                    requestFunc: this.store.getData(), // 使用箭头函数确保上下文正确
                    widgetHelper: templateHelper?.getWidgetHelper(wId),
                    ref: ref => {
                        this.customSort = ref;
                    },
                }}
                listeners={[
                    {
                        eventName: BI.Popover.EVENT_CONFIRM,
                        action: () => {
                            this.store.setDimensionSort({
                                ...this.customSort.getValue(),
                                type: BI.BICst.DESIGN.SORT.FILTER_CUSTOM,
                            });
                            BI.Popovers.remove(id);
                        },
                    },
                    {
                        eventName: BI.Popover.EVENT_CLOSE,
                        action: () => {
                            BI.Popovers.remove(id);
                        },
                    },
                ]}
            />
        ).open(id);
    }

    private createFilter() {
        const { templateHelper } = this.options;
        const name = UUID();
        BI.Popovers.create(
            name,
            <BI.BarPopover
                size="big"
                container={`#${templateHelper?.getId()}`}
                header={BI.i18nText('BI-Design_Add_Dimension_Filter', this.model.displayName)}
                body={
                    <DimensionItemFilter
                        templateHelper={templateHelper}
                        tableName={this.model.selectedTable}
                        dimension={Fix.toJSON(this.model.dimension)}
                        $point={BI.BICst.POINT.DESIGN_WIDGET_DIMENSION_FILTER}
                        ref={ref => {
                            this.filterCenter = ref;
                        }}
                    />
                }
                listeners={[
                    {
                        eventName: BI.Popover.EVENT_CONFIRM,
                        action: () => {
                            this.store.setFilter(this.filterCenter.getValue());
                            BI.Popovers.remove(name);
                        },
                    },
                    {
                        eventName: BI.Popover.EVENT_CLOSE,
                        action: () => {
                            BI.Popovers.remove(name);
                        },
                    },
                ]}
            />
        ).open(name);
    }
}
