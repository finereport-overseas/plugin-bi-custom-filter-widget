import { isNotEmptyObject } from "@fui/core";
import { model, Model } from '../../../../../core';
import { CommonUtils } from '../../../utils';

export interface FilterItemValue {
    filterType: number;
    FilterItemValue: Obj;
    targetId: string;
}

interface DimensionItemFilterModelState {
    value: FilterItemValue;
}

@model()
export class DimensionItemFilterModel extends Model {
    static xtype = 'bi.model.design.widget.control.dimension.filter';

    state(): DimensionItemFilterModelState {
        const { filter } = this.options;

        return {
            value: filter,
        };
    }

    computed = {
        conditions: () => {
            const filter = Fix.toJSON(this.model.value);

            return CommonUtils.transformConditions2Tree(isNotEmptyObject(filter) ? [filter] : []);
        },
    };

    actions = {
        setFilter: (v: FilterItemValue) => {
            this.model.value = v;
        },
    };
}
