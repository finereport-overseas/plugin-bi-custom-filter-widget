import { shortcut, store } from '../../core';
import { ControlFilterModel } from './control.filter.model';
import {
    bind,
    isUndefined,
    Selection,
    isNotEmptyArray,
    size,
    first,
    Models,
} from '@fui/core';
import { createControlWidgetItemsByData } from '../control/utils';
import { CalculationUtils } from '../control/utils';
import { setCssScale, setTransformScale } from '../control/utils';

export interface ControlStringSingleProps {
    baseCls: string;
    $testId: string;
    height: number;
    width?: number;
    isPreviewMode: boolean;
    cssScaleGetter: () => number;
}

@shortcut()
@store(ControlFilterModel)
export class ControlStringSingle extends BI.Widget {
    static xtype = 'bi.string_control.single';

    static EVENT = {
        EVENT_CHANGE: 'EVENT_CHANGE',
    };

    props: ControlStringSingleProps = {
        baseCls: 'bi-string-control-single',
        $testId: 'bi-string-control-single',
        height: 24,
        isPreviewMode: false, // 是否是预览
        cssScaleGetter: () => 1,
    };

    model: ControlFilterModel['model'];
    store: ControlFilterModel['store'];

    private combo: BI.SingleSelectInsertCombo;
    private errorPane: any;

    watch = {
        disabled: () => {
            this.combo.setEnable(!this.model.disabled);
            this.errorPane.setVisible(this.model.disabled);
        },
    };

    mounted() {
        this.setValue(
            this.model.widgetHelper?.getResultWidgetValue(true, this.model.value) ??
                this.model.value
        );
    }

    render() {
        const { width, height, isPreviewMode } = this.options;

        return [
            {
                type: BI.HorizontalLayout.xtype,
                verticalAlign: 'middle',
                horizontalAlign: 'stretch',
                columnSize: ['fill'],
                items: [
                    {
                        el: {
                            type: BI.SingleSelectInsertCombo.xtype,
                            container: `#${this.model.templateHelper.getId()}`,
                            popup: {
                                cls: 'bi-control-widget-popup bi-use-css-scale',
                                _store: () => Models.getModel('bi.model.use_css_scale'),
                            },
                            masker: {
                                container: `#${this.model.templateHelper.getId()}`,
                            },
                            simple: false,
                            $testId: 'bi-string-control-single-combo',
                            $value: 'trigger',
                            value: this.deAssertValue(
                                this.model.widgetHelper?.getResultWidgetValue(true, this.model.value)
                            ),
                            itemsCreator: bind(this._itemsCreator, this),
                            text: BI.i18nText('BI-Basic_Unrestricted'),
                            width,
                            height,
                            disabled: this.model.disabled,
                            warningTitle: () => {
                                return this.model.warningTitle;
                            },
                            $point: BI.BICst.POINT.DESIGN_STRING_CONTROL_WIDGET,
                            belowMouse: true,
                            ref: (_ref: any) => {
                                this.combo = _ref;
                            },
                            listeners: [
                                {
                                    eventName: BI.SingleSelectInsertCombo.EVENT_BEFORE_POPUPVIEW,
                                    action: () => {
                                        isPreviewMode && this.setScale(this.combo.getPopup());
                                    },
                                },
                                {
                                    eventName: BI.SingleSelectInsertCombo.EVENT_START,
                                    action: () => {
                                        isPreviewMode &&
                                            this.setScale(
                                                this.combo.getTrigger().getSearcher().getSearcher().getView()
                                            );
                                    },
                                },
                                {
                                    eventName: BI.MultiSelectInsertCombo.EVENT_CONFIRM,
                                    action: () =>
                                        this.fireEvent(BI.ControlStringSingle.EVENT.EVENT_CHANGE, this.getValue()),
                                },
                            ],
                            valueFormatter: (v: string) => {
                                return BI.Func.replaceLineBreaks(v);
                            },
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

    setValue(v?: any) {
        const value = this.deAssertValue(v);
        this.combo.setValue(value);
    }

    getValue() {
        const val = this.combo.getValue();

        if (isUndefined(val)) {
            return {
                type: Selection.Multi,
                value: [],
                assist: [],
            };
        }

        return {
            // 转成多选的结构
            type: Selection.Multi,
            value: [val],
            assist: [val],
        };
    }

    reset() {
        this.setValue();
    }

    _itemsCreator(options: { type: number }, callback: Function) {
        if (this.model.useCustom && isNotEmptyArray(this.model.customValue)) {
            // 使用自定义值列表时
            callback({
                items: this.createItemsByData(this.model.customValue, options, true),
            });
        } else if (size(this.model.dimensions) === 0) {
            callback([]);
        } else {
            CalculationUtils.getControlWidgetDataByWidgetConfig(
                this.model.widgetConfig,
                (res: any) => {
                    const { data = { value: [], hasNext: false }, errorCode } = res;

                    if (errorCode === BI.BICst.ErrorCode.STRING_SEARCH_OUT_OF_LIMIT) {
                        callback({
                            tipText: BI.i18nText('BI-Design_Search_Result_More_Than_10000'),
                        });

                        return;
                    }
                    if (errorCode === BI.BICst.RES_STATUS.CACHE_MISS) {
                        callback({
                            tipText: BI.i18nText('BI-Conf_Cache_Loading_Retry_Later'),
                        });

                        return;
                    }
                    if (options.type === BI.MultiSelectCombo.REQ_GET_ALL_DATA) {
                        callback({
                            items: this.createItemsByData(data.value, options),
                        });

                        return;
                    }

                    if (options.type === BI.MultiSelectCombo.REQ_GET_DATA_LENGTH) {
                        callback({ count: data.value });

                        return;
                    }

                    callback({
                        items: this.createItemsByData(data.value, options),
                        hasNext: data.hasNext,
                    });
                },
                { textOptions: options },
                null,
                this.model.templateHelper
            );
        }
    }

    private setScale(el: any) {
        const { cssScaleGetter } = this.options;

        setCssScale(el, cssScaleGetter());
        setTransformScale(el, this.model.templateHelper.getReportScale());
    }

    private createItemsByData(valueArray: string[], options: Obj, isCustomValue = false) {
        return createControlWidgetItemsByData(
            valueArray,
            options.keywords || [],
            options.selectedValues || [],
            isCustomValue
        );
    }

    private deAssertValue(v?: Obj) {
        const value = v || {};

        return first(value.value);
    }
}
