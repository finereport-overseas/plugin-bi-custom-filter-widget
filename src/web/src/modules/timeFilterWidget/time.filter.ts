import { shortcut, store } from '../../core';
import { ControlFilterModel } from './time.filter.model';
import { formatDate, getControlUsedMeasuresAndTableNames, setCssScale, setTransformScale } from '../../utils';

@shortcut()
@store(ControlFilterModel)
export class ControlDateInterval extends BI.Widget {
    static xtype = 'bi.customfilterwidget.date_interval_control';
    static EVENT = {
        EVENT_CHANGE: 'EVENT_CHANGE',
    };

    props = {
        baseCls: 'bi-date-interval-control',
        $testId: 'bi-date-interval-control',
        isPreviewMode: false, // 是否是预览
        cssScaleGetter: () => 1,
    };

    model: ControlFilterModel['model'];
    store: ControlFilterModel['store'];

    private combo: BI.DateInterval;

    private yearMap: Obj;
    private monthMap: Obj;

    mounted() {
        this.getMinMaxDate();
    }

    watch = {
        dimensions: () => {
            this.setYearMonthMap();
        },

        'useDateInterval || formatDateIntervalValue': () => {
            this.setMinMaxDate();
        },
    };

    render() {
        console.log('hello world111')
        const { isPreviewMode } = this.options;
        this.yearMap = {};
        this.monthMap = {};
        const start = formatDate(BI.get(this.model.formatDateIntervalValue, 'start'));
        const end = formatDate(BI.get(this.model.formatDateIntervalValue, 'end'));

        return {
            type: BI.DateInterval.xtype,
            container: `#${this.model.templateHelper.getId()}`,
            popup: {
                cls: 'bi-control-widget-popup bi-use-css-scale',
                _store: () => BI.Models.getModel('bi.model.use_css_scale'),
            },
            isPreview: isPreviewMode,
            simple: false,
            minDate: this.model.useDateInterval && BI.isNotEmptyString(start) ? start : BI.BICst.DATE_DEFAULT_VALUE.MIN,
            maxDate: this.model.useDateInterval && BI.isNotEmptyString(end) ? end : BI.BICst.DATE_DEFAULT_VALUE.MAX,
            ref: (_ref: BI.DateInterval) => {
                this.combo = _ref;
            },
            behaviors: {
                highlight: (val: string) => this.yearMap[val] === true || this.monthMap[val] === true,
            },
            value: this.model.widgetHelper?.getResultWidgetValue(true, this.model.value),
            listeners: [
                {
                    eventName: BI.DateInterval.EVENT_BEFORE_START_POPUPVIEW,
                    action: () => {
                        isPreviewMode && this.setScale(this.combo.getPopup().start);
                    },
                },
                {
                    eventName: BI.DateInterval.EVENT_BEFORE_END_POPUPVIEW,
                    action: () => {
                        isPreviewMode && this.setScale(this.combo.getPopup().end);
                    },
                },
                {
                    eventName: BI.DateInterval.EVENT_CHANGE,
                    action: () => {
                        this.fireEvent(ControlDateInterval.EVENT.EVENT_CHANGE, this.getValue());
                    },
                },
                {
                    eventName: BI.DateInterval.EVENT_BEFORE_YEAR_MONTH_POPUPVIEW,
                    action: () => {
                        this.setYearMonthMap();
                    },
                },
            ],
        };
    }

    private setScale(el: any) {
        const { cssScaleGetter } = this.options;

        setCssScale(el, cssScaleGetter());
        setTransformScale(el, this.model.templateHelper.getReportScale());
    }

    getValue() {
        // BI-57185 后端不够健壮，对于空对象的判断有问题。希望前端没有过滤条件时，value置为null
        const value = this.combo.getValue();
        if (BI.isNull(value.start) && BI.isNull(value.end)) {
            return null;
        }

        return value;
    }

    setValue(v?: any) {
        this.combo.setValue(v);
    }

    reset() {
        this.setValue();
    }

    private setYearMonthMap() {
        if (BI.size(this.model.dimensions) <= 0) {
            return;
        }

        BI.Utils.getWidgetDataByWidgetInfo(
            BI.extend(this.model.widgetConfig, {
                type: BI.BICst.DESIGN.WIDGET.MONTH,
            }),
            (res: any) => {
                const { data = { year: [] } } = res;
                if (BI.isNotEmptyArray(data.year)) {
                    this.yearMap = BI.makeObject(data.year, true);
                    this.combo.doBehavior();
                }
            },
            null,
            {
                templateHelper: this.model.templateHelper,
            }
        );
    }

    private setMinMaxDate() {
        const start = formatDate(BI.get(this.model.formatDateIntervalValue, 'start'));
        const end = formatDate(BI.get(this.model.formatDateIntervalValue, 'end'));
        this.combo.setMinDate(
            this.model.useDateInterval && BI.isNotEmptyString(start) ? start : BI.BICst.DATE_DEFAULT_VALUE.MIN
        );
        this.combo.setMaxDate(this.model.useDateInterval && BI.isNotEmptyString(end) ? end : BI.BICst.DATE_DEFAULT_VALUE.MAX);
    }

    // 获取最早最晚日期
    private getMinMaxDate(): Promise<{minData: any, maxData: any}> {
        console.log('test', this.model)

        return BI.Utils.getControlDefaultValueByWidgetInfo([
            {...this.getRequestParams(), originDefaultValue: 1, measuresConfig: []}
        ], this.model.templateHelper).then((minRes) => {
            const minData = minRes.data;
            console.log('最早日期', minData);

            // 返回第二个请求的Promise
            return BI.Utils.getControlDefaultValueByWidgetInfo(
                [{...this.getRequestParams(), originDefaultValue: 2, measuresConfig: []}], this.model.templateHelper).then((maxRes) => {
                const maxData = maxRes.data;
                console.log('最晚日期', maxData);

                return { minData, maxData };
            });
        }).catch((error) => {
            console.error('获取日期范围失败:', error);
        });
    }

    // 获取请求参数
    private getRequestParams () {
        const measurePoolHelper = this.model.templateHelper.getMeasurePoolHelper();
        const measureHelper = measurePoolHelper.getMeasureHelper();
        // 未保存时 dimensions 和 widget 不一样
        let fieldIds: string[] = [];
        BI.each(this.model.dimensions, (_, dimension) => {
        const { fieldId, sort } = dimension;

        fieldIds = [...fieldIds, fieldId, ...measureHelper.getAllUsedCalTargets(fieldId)];

        if (sort?.targetFieldId) {
            fieldIds = [
                ...fieldIds,
                sort.targetFieldId,
                ...measureHelper.getAllUsedCalTargets(sort.targetFieldId),
            ];
        }
        });

        const { measures, generaTableNames } = getControlUsedMeasuresAndTableNames(fieldIds, measureHelper);
        console.log('test11', measures, this.model);
        const tableNames = this.model.selectedTable;
        const relationTableNames = BI.flatten(
            this.model.templateHelper.getPoolHelper().getRelationModelByTableNames(tableNames)
        );

        return {
            wId: this.model.wId,
            dimensions: this.model.dimensions,
            view: this.model.view,
            value: this.model.value,
            type: this.model.type,
            tableName: BI.uniq(
                BI.concat(
                    tableNames,
                    generaTableNames.filter(tableName => relationTableNames.includes(tableName))
                )
            ),
            measuresConfig: [],
            dateIntervalValue: this.model.dateIntervalValue,
            useDateInterval: this.model.useDateInterval,
            showTime: this.model.showTime,
        };
    }
}
