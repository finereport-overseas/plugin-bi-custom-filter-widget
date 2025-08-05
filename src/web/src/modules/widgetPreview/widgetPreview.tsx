
import { isFilterValueNull } from '../control/utils';
import { shortcut, store } from '../../core';
import { WidgetPreviewModel } from './widgetPreview.model';

interface WidgetPreviewProps {
    baseCls: string;
    breakThreshold: number;
}

@shortcut()
@store(WidgetPreviewModel)
export class WidgetPreview extends BI.Widget {
    static xtype = 'bi.custom.design.widget.preview';

    static EVENT = {
        CHANGE: 'EVENT_CHANGE',
    };

    props: WidgetPreviewProps = {
        baseCls: 'bi-design-widget-template',
        breakThreshold: 0.35,
    };

    private model: WidgetPreviewModel['model'];

    private tab: any;

    private buttonGroup: any;

    private bubbleKey = BI.UUID();

    private setErrorTip(visible: boolean) {
        visible
            ? BI.Bubbles.show(this.bubbleKey, BI.i18nText('BI-Design_Option_Range_Empty_Tip'), this.buttonGroup, {})
            : BI.Bubbles.hide(this.bubbleKey);
    }

    mounted() {
        console.log('mounted');
    }

    render() {
        return (
            <BI.ButtonGroup
                layouts={
                    <BI.VerticalFillLayout
                        rowSize={['fill']}
                        cls={this.model.needScrollLayout ? 'control-widget-scrollable-layout' : ''}
                    />
                }
                ref={ref => (this.buttonGroup = ref)}
                items={this.getControlItems()}
            />
        );
    }

    private getControlItems() {
        console.log('controlType', this.model.controlType);
        // 这里定义type的时候必须定义成自定义预览的
        return [
            {
                // type: this.model.controlType,
                type: 'bi.string_control.multi',
                ref: (ref: any) => {
                    this.tab = ref;
                },
                listeners: [
                    {
                        eventName: 'EVENT_CHANGE',
                        action: (v: any, currentTimeTagId?: string) => {
                            if (isFilterValueNull(v) && this.model.useOptionRange) {
                                this.setErrorTip(true);
                                this.model.setControlInvalid(false);
                            } else {
                                BI.isNotNull(currentTimeTagId) && this.model.setCurrentTimeTagId(currentTimeTagId);
                                this.model.setValueAndRefresh(v);
                                this.setErrorTip(false);
                                !this.model.widgetHelper.isControlValid() && this.model.setControlInvalid(true);
                            }
                        },
                    },
                ],
            },
        ];
    }

}
