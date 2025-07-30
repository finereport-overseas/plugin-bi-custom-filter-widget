import { shortcut, store } from '../../../../../core';
import { Filter, AndOrFilterExpander, FilterOperation, AbstractFilterItem } from '@fui/materials';
import { DimensionItemFilterModel, FilterItemValue } from './dimensionitem.filter.model';
import { DimensionString } from './items/string';

interface DimensionItemFilterProps {
    baseCls: string;
    $point: string;
    dimension: any | null;
    tableName: string[];
    templateHelper: any | null;
}

@shortcut()
@store(DimensionItemFilterModel, {
    props(this: DimensionItemFilter) {
        const { dimension, $point } = this.options;

        return {
            dId: dimension?.id,
            filter: dimension?.filter,
            $point,
        };
    },
})
export class DimensionItemFilter extends BI.Widget {
    static xtype = 'bi.design.widget.control.dimension.filter';

    props: DimensionItemFilterProps = {
        baseCls: 'bi-design-widget-control-dimension-filter',
        $point: '',
        dimension: null,
        tableName: [],
        templateHelper: null,
    };

    private model: DimensionItemFilterModel['model'];
    private store: DimensionItemFilterModel['store'];

    private filter: Filter;

    render() {
        const { $point, dimension, tableName, templateHelper } = this.options;

        return (
            <BI.AbsoluteLayout>
                <el top={0} left={0} right={0} bottom={0}>
                    <Filter
                        $point={$point}
                        items={this.model.conditions}
                        expander={<AndOrFilterExpander />}
                        ref={ref => {
                            this.filter = ref;
                        }}
                        el={
                            <FilterOperation
                                selections={[AbstractFilterItem.FILTER_OPERATION_CONDITION]}
                                logic={{
                                    dynamic: false,
                                }}
                            />
                        }
                        itemCreator={(item: Obj) => {
                            item.dId = dimension?.id;
                            item.dimension = dimension;
                            item.tableName = tableName;
                            item.type = DimensionString.xtype;
                            item.templateHelper = templateHelper;
                            if (item.value === BI.BICst.ANALYSIS_FILTER_TYPE.EMPTY_CONDITION) {
                                item.value = BI.BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE;
                                item.filterType = BI.BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE;
                                item.node.set('data', item);
                            }
                            item.afterValueChange = () => {
                                this.store.setFilter(this.filter.getValue()[0]);
                            };
                            item.onDelete = () => {
                                this.store.setFilter(this.filter.getValue()[0]);
                            };
                        }}
                        listeners={[
                            {
                                eventName: 'EVENT_CHANGE',
                                action: () => {
                                    this.store.setFilter(this.filter.getValue()[0]);
                                },
                            },
                        ]}
                    />
                </el>
            </BI.AbsoluteLayout>
        );
    }

    getValue(): FilterItemValue {
        return this.model.value;
    }
}
