import { model, Model } from '../../core';

@model()
export class WidgetPreviewModel extends Model {
    static xtype = 'bi.model.design.widget.preview';

    state() {
        return {
            detailPopoverOpen: false,
            needMoreRefresh: 0,
            showTitleSetting: false,
            showEmptyState: 0,
            refreshControlState: 0,
        };
    }

    context = ['widgets', 'widget', 'templateStyle', 'freeWidgetIds', 'templateHelper', 'widgetHelper', 'needScrollLayout', 'controlType', 'useOptionRange', 'setControlInvalid', 'setCurrentTimeTagId', 'setValueAndRefresh', ''] as const;

    childContext = [
        'dimensions',
        'view',
        'value',
        'type',
        'showTime',
        'wId',
        'selectedTable',
        'useCustom',
        'customValue',
        'useDateInterval',
        'dateIntervalValue',
        'useOptionRange',
        'refreshControlState',
        'monoWidthDisplay',
        'widgetTimeTags',
        'selectedTimeTagIds',
        'currentTimeTagId',
        'useParameter',
    ] as const;
}
