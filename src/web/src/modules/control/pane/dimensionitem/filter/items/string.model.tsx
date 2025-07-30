import { isNull } from "@fui/core";
import { model, Model } from '../../../../../../core';
import { CalculationUtils } from '../../../../utils';

@model()
export class DimensionStringModel extends Model {
    static xtype = 'bi.model.design.control.dimension.filter.string';

    state() {
        const { filterType, filterValue } = this.options;

        return {
            filterType,
            filterValue: isNull(filterValue) ? CalculationUtils.getDefaultFilterValue(filterType) : filterValue,
        };
    }

    actions = {
        setFilterType: (v: number) => {
            this.model.filterType = v;
            this.model.filterValue = BI.Utils.getDefaultFilterValue(v);
        },

        setFilterValue: (v: string | Obj) => {
            this.model.filterValue = v;
        },
    };
}
