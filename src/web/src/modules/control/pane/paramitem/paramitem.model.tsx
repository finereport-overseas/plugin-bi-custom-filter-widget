import { model, Model } from '../../../../core';

@model()
export class ParamItemModel extends Model {
    static xtype = 'bi.model.component.select.control_pane.param_item';

    context = ['parameterFields'] as const;

    computed = {
        displayName: () => {
            const { fieldId, poolHelper } = this.options;

            return poolHelper.getFieldNameById(fieldId);
        },

        nameValid: () => {
            const { fieldId, poolHelper } = this.options;

            return poolHelper.isOriginFieldExist(fieldId);
        },

        nameMarkCls: () => (this.model.nameValid ? '' : ' marked-red'),

        nameTipType: () => (this.model.nameValid ? 'success' : 'warning'),
    };

    actions = {
        deleteParamField: () => {
            this.model.parameterFields = [];
        },
    };
}
