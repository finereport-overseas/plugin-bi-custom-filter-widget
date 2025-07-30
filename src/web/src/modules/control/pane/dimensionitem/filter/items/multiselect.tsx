import { shortcut } from '../../../../../../core';
import { MultiSelectInsertCombo, Widget, MultiSelectCombo, each, Selection, get, contains } from '@fui/core';
import { CalculationUtils } from '../../../../utils';
import { MeasureType } from '../../../../contsant';
import { Funct } from '../../../../utils';

interface FilterMultiSelectProps {
    baseCls: string;
    width: number;
    height: number;
    dimension: any | null;
    templateHelper: any | null;
    tableName: string[];
    value: Obj | undefined;
}

interface ItemDimension {
    type: number;
    name: string;
    fieldId: string;
    group: Obj;
    sort: Obj;
}

interface ItemData {
    hasNext: boolean;
    resultType: string;
    rowSize: number;
    value: Array<string>;
}

interface ItemValue {
    value: Array<string>;
    type: number;
    assist: Array<string>;
}

@shortcut()
export class FilterMultiSelect extends Widget {
    static xtype = 'bi.design.control.select_dimension_data_combo';

    static EVENT = {
        CONFIRM: 'EVENT_CONFIRM',
    };

    props: FilterMultiSelectProps = {
        baseCls: 'bi-select-dimension-data-combo',
        height: 28,
        dimension: null,
        templateHelper: null,
        tableName: [],
        width: 150,
        value: undefined,
    };

    private combo: MultiSelectInsertCombo;

    render() {
        const { width, height, value } = this.options;

        return (
            <MultiSelectInsertCombo
                simple={true}
                width={width}
                height={height}
                value={value}
                text={BI.i18nText('BI-Basic_Unrestricted')}
                itemsCreator={(op: Obj, callback: Function) => {
                    this.itemsCreator(op, callback);
                }}
                ref={ref => {
                    this.combo = ref;
                }}
                listeners={[
                    {
                        eventName: MultiSelectCombo.EVENT_CONFIRM,
                        action: () => {
                            this.fireEvent(FilterMultiSelect.EVENT.CONFIRM);
                        },
                    },
                ]}
            />
        );
    }

    private itemsCreator(options: Obj, callback: Function) {
        const { dimension, tableName, templateHelper } = this.options;
        const itemDimension: ItemDimension = {
            type: dimension!.type,
            name: dimension!.name,
            fieldId: dimension!.fieldId,
            group: dimension!.group,
            sort: dimension!.sort,
        };
        const dimensions: Obj = {};
        const view: Obj = {};
        dimensions[dimension!.id] = itemDimension;
        view[BI.BICst.REGION.DIMENSION1] = [dimension!.id];
        const measures = templateHelper!
            .getMeasurePoolHelper()
            .getMeasureHelper()
            .getRelationMeasures(dimension!.fieldId)
            .filter(measure =>
                measure.measureType === MeasureType.NEW ||
                templateHelper!.getMeasurePoolHelper().getMeasureHelper().isOriginBusinessModelMeasure(measure)
            );

        CalculationUtils.getWidgetDataByWidgetInfo(
            {
                dimensions,
                view,
                type: BI.BICst.DESIGN.WIDGET.STRING,
                tableName,
                measures,
            },
            (res: any) => {
                const data = res.data || {};

                if (res.errorCode === BI.BICst.ErrorCode.STRING_SEARCH_OUT_OF_LIMIT) {
                    callback({
                        tipText: BI.i18nText('BI-Design_Search_Result_More_Than_10000'),
                    });

                    return;
                }
                if (res.errorCode === BI.BICst.RES_STATUS.CACHE_MISS) {
                    callback({
                        tipText: BI.i18nText('BI-Conf_Cache_Loading_Retry_Later'),
                    });

                    return;
                }

                if (options.type === MultiSelectCombo.REQ_GET_ALL_DATA) {
                    callback({
                        items: this.createItemsByData(data),
                    });

                    return;
                }

                if (options.type === MultiSelectCombo.REQ_GET_DATA_LENGTH) {
                    callback({ count: data.value });

                    return;
                }

                callback({
                    items: this.createItemsByData(data, options),
                    hasNext: data.hasNext,
                });
            },
            { textOptions: options },
            {
                templateHelper,
            }
        );
    }

    private createItemsByData(data: ItemData, options: Obj) {
        const result: Obj[] = [];
        const selectedValues = get(options, ['selectedValues'], []);
        each(data.value, (_idx, value) => {
            if (!contains(selectedValues, value)) {
                result.push({
                    text: Funct.replaceLineBreaks(value),
                    value,
                    title: value,
                });
            }
        });

        return result;
    }

    private assertValue(v: ItemValue) {
        return {
            type: v.type || Selection.Multi,
            value: v.value || [],
            assist: v.assist || [],
        };
    }

    setValue(v: ItemValue) {
        this.combo.setValue(this.assertValue(v));
    }

    getValue() {
        const { type, value, assist } = this.combo.getValue() || {};

        return {
            type,
            value,
            assist,
        };
    }

    populate() {
        this.combo.populate();
    }
}
