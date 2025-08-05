import '../dimensionitem/dimensionitem.less';
import './drag.capsule.less';

import { shortcut, store } from '../../../../core';
import { ParamItemModel } from './paramitem.model';

interface ParamItemProps {
    baseCls: string;
    fieldId: string;
    height: number;
    poolHelper: any | null;
}

const constants = {
    DIMENSION_BUTTON_HEIGHT: 20,
    COMBO_WIDTH: 25,
};

@shortcut()
@store(ParamItemModel, {
    props(this: ParamItem) {
        const { fieldId, poolHelper } = this.options;

        return {
            fieldId,
            poolHelper,
        };
    },
})
export class ParamItem extends BI.Widget {
    static xtype = 'bi.custom.component.select.control_pane.param_item';

    props: ParamItemProps = {
        baseCls: 'bi-component-select-control-pane-param-item region-dimension-button bi-capsule-border',
        fieldId: '',
        height: constants.DIMENSION_BUTTON_HEIGHT,
        poolHelper: null,
    };

    private model: ParamItemModel['model'];
    private store: ParamItemModel['store'];

    private operator = BI.BICst.WIDGET_OPERATOR;

    render() {
        const { height } = this.options;

        return (
            <BI.DefaultLayout tagName="li" height={height}>
                <BI.VerticalAdaptLayout hgap={5} height={height}>
                    <BI.Label
                        text={this.model.displayName}
                        tipType={this.model.nameTipType}
                        cls={`field-name${this.model.nameMarkCls}`}
                        title={() => {
                            return this.model.displayName;
                        }}
                        warningTitle={() => {
                            return this.model.displayName + BI.i18nText('BI-Conf_FieldName_Missing');
                        }}
                    />
                    <BI.DownListCombo
                        cls="dimension-down-list-combo"
                        iconCls="capsule-combo-down icon-size-12"
                        items={[
                            [
                                {
                                    cls: 'red-delete-font',
                                    value: this.operator.DELETE,
                                    text: BI.i18nText('BI-Basic_Delete'),
                                },
                            ],
                        ]}
                        listeners={[
                            {
                                eventName: BI.DownListCombo.EVENT_CHANGE,
                                action: v => {
                                    this.operate(v);
                                },
                            },
                        ]}
                    />
                </BI.VerticalAdaptLayout>
            </BI.DefaultLayout>
        );
    }

    private operate(v: string) {
        switch (v) {
            case this.operator.DELETE:
                this.store.deleteParamField();
                break;
            default:
                break;
        }
    }
}
