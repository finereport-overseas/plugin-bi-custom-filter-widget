import { shortcut, store } from '../../core';
import { ControlFilterModel } from './number.filter.model';
import { setCssScale, setTransformScale } from '../../utils';

@shortcut()
@store(ControlFilterModel)
export class ControlNumber extends BI.Widget {
    static xtype = 'bi.customfilterwidget.number_control';

    static EVENT = {
        EVENT_CHANGE: 'EVENT_CHANGE',
    };

    props = {
        baseCls: 'bi-number-control',
        $testId: 'bi-number-control',
        isPreviewMode: false, // 是否是预览
        cssScaleGetter: () => 1,
    };

    model: ControlFilterModel['model'];
    store: ControlFilterModel['store'];

    private numberInterval: any;
    private errorPane: any;

    watch = {
        disabled: () => {
            this.numberInterval.setEnable(!this.model.disabled);
            this.errorPane.setVisible(this.model.disabled);
        },
    };

    mounted() {
        this.setValue(this.model.value);
    }

    render() {
        const { isPreviewMode } = this.options;

        return [
            {
                type: BI.HorizontalLayout.xtype,
                verticalAlign: 'middle',
                horizontalAlign: 'stretch',
                columnSize: ['fill'],
                items: [
                    {
                        el: {
                            type: BI.NumberInterval.xtype,
                            container: `#${this.model.templateHelper.getId()}`,
                            popup: {
                                cls: 'bi-control-widget-popup bi-use-css-scale',
                                _store: () => BI.Models.getModel('bi.model.use_css_scale'),
                            },
                            disabled: this.model.disabled,
                            warningTitle: () => this.model.warningTitle,
                            belowMouse: true,
                            $point: BICst.POINT.DESIGN_CONTROL_WIDGET,
                            ref: (_ref: any) => {
                                this.numberInterval = _ref;
                            },
                            listeners: [
                                {
                                    eventName: BI.NumberInterval.EVENT_CHANGE,
                                    action: () => {
                                        this.fireEvent(ControlNumber.EVENT.EVENT_CHANGE, this.getValue());
                                    },
                                },
                                {
                                    eventName: BI.NumberInterval.EVENT_BEFORE_LEFT_POPUPVIEW,
                                    action: () => {
                                        isPreviewMode && this.setScale(this.numberInterval.getLeftCombo().getPopup());
                                    },
                                },
                                {
                                    eventName: BI.NumberInterval.EVENT_BEFORE_RIGHT_POPUPVIEW,
                                    action: () => {
                                        isPreviewMode && this.setScale(this.numberInterval.getRightCombo().getPopup());
                                    },
                                },
                            ],
                        },
                    },
                ],
            },
            {
                type: BI.AbsoluteLayout.xtype,
                items: [
                    {
                        el: {
                            type: 'bi.tip_mask',
                            invisible: !this.model.disabled,
                            disabled: true,
                            belowMouse: true,
                            warningTitle: () => this.model.warningTitle,
                            ref: (_ref: any) => {
                                this.errorPane = _ref;
                            },
                        },
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                    },
                ],
            },
        ];
    }

    private setScale(el: any) {
        const { cssScaleGetter } = this.options;

        setCssScale(el, cssScaleGetter());
        setTransformScale(el, this.model.templateHelper.getReportScale());
    }

    getValue() {
        return this.numberInterval.getValue();
    }

    setValue(v?: any) {
        this.numberInterval.setValue(BI.isNull(v) ? BI.Utils.getDefaultFilterValue(this.model.type) : v);
    }

    reset() {
        this.setValue();
    }
}
