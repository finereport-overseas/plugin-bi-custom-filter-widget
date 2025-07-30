import './control.filter.less';
import { shortcut, store } from '../../../core/index';
import {
    isNull,
    isEmptyArray,
    map,
    size,
    uniq,
    filter,
    isNotEmptyString,
    isNotNull,
    UUID,
    indexOf,
} from '@fui/core';
import { ControlFilterModel } from './control.filter.model';
import { insertDropPlaceholder, addRegionBorder, removeRegionBorder } from '../utils/index';

interface ControlFilterProps {
    baseCls: string;
}

const CONSTANTS = {
    AREA_SIZE: 40,
    REGION_DIMENSION_GAP: 10,
    TRIGGER_BUTTON_HEIGHT: 20,
    EMPTY_TEXT_HEIGHT: 24,
};

enum RegionType {
    DIM_REGION = 'DIM_REGION',
    PARAM_REGION = 'PARAM_REGION',
    CONTROL_REGION = 'CONTROL_REGION',
}

@shortcut()
@store(ControlFilterModel)
export class ControlFilter extends BI.Widget {
    static xtype = 'bi.custom.control.filter';

    props: ControlFilterProps = {
        baseCls: 'bi-control-filter',
    };

    private model: ControlFilterModel['model'];
    private store: ControlFilterModel['store'];

    //private controlSection: ControlFilterPane;
    private dimRegionSection: BI.VerticalAdaptLayout; // 字段拖拽区域
    private paramRegionSection: BI.VerticalAdaptLayout; // 字段实际值拖拽区域
    private dimensions: BI.VirtualGroup;
    private paramFields: BI.VirtualGroup;
    private controlPane: any;

    watch = {
        dimensionItems: () => {
            this.dimensions.populate(this.getDimsWithWatermark());
        },

        paramItems: () => {
            this.paramFields?.populate(this.getParamsWithWatermark());
        },

        nameStyleType: () => {
            this.controlPane.setCustomStyle();
        },

        value: (value: Obj | null) => {
            // 文本控件、树控件在dimension改变后需要重置
            if (isNull(value)) {
                this.controlPane.reset();
            }
        },
    };

    mounted() {
        this.store.checkFormulasValidation();

        this.dimRegionSection.element.droppable(this.getDropFieldOption(RegionType.DIM_REGION));
        this.dimensions.element.sortable(this.getSortFieldOption(RegionType.DIM_REGION));

        this.paramRegionSection.element.droppable(this.getDropFieldOption(RegionType.PARAM_REGION));
        this.paramFields.element.sortable(this.getSortFieldOption(RegionType.PARAM_REGION));

        this.controlPane.element.droppable(this.getDropFieldOption(RegionType.CONTROL_REGION));

    }

    // 添加一个新的方法来渲染 controlPane
    private renderControlPane() {
        return (
            <BI.Widget
                type="bi.control.widget.wrapper"
                ref={(container: any) => {
                    this.controlPane = container;
                }}
                listeners={[
                    {
                        eventName: 'EVENT_CHANGE',
                        action: this.store.setWidgetValue,
                    },
                    {
                        eventName: 'EVENT_TITLE_CHANGE',
                        action: (v: any) => {
                            this.store.changeTitle(v);
                        },
                    },
                ]}
            />
        );
    }

    render() {
        return (
            <BI.VerticalFillLayout innerHgap={12} rowSize={['', 'fill']}>
                <BI.VerticalLayout>
                    {this.createFieldArea()}
                    {this.createActualFieldArea()}
                </BI.VerticalLayout>
                <BI.VerticalLayout tgap={10}>
                    {this.renderControlPane()}
                </BI.VerticalLayout>
            </BI.VerticalFillLayout>
        );
    }

    // 上方字段拖拽区域
    private createFieldArea() {
        return (
            <BI.VerticalAdaptLayout
                cls="region-field-container bi-background"
                columnSize={[CONSTANTS.AREA_SIZE, 'fill']}
                ref={ref => {
                    this.dimRegionSection = ref;
                }}
            >
                <BI.Label text={BI.i18nText('BI-Basic_Fields')} />
                <BI.VerticalLayout cls="region-area">
                    <el tgap={4} bgap={4}>
                        <BI.VirtualGroup
                            cls="dimension-region-container region-block full-size bi-background"
                            $testId="bi-control-pane-dimension-region-container"
                            layouts={[<BI.FloatLeftLayout lgap={CONSTANTS.REGION_DIMENSION_GAP} tgap={4} bgap={4} />]}
                            ref={ref => {
                                this.dimensions = ref;
                            }}
                        >
                            {this.getDimsWithWatermark()}
                        </BI.VirtualGroup>
                    </el>
                </BI.VerticalLayout>
            </BI.VerticalAdaptLayout>
        );
    }

    // 下方真实值字段拖拽区域
    private createActualFieldArea() {
        return (
            <BI.VerticalLayout>
                <el tgap={10}>
                    <BI.VerticalAdaptLayout
                        cls="region-field-container bi-background"
                        columnSize={[CONSTANTS.AREA_SIZE, 'fill']}
                        disabled={() => !this.model.paramAvailable}
                        invisible={() => !this.model.showParameterFieldsRegion}
                        ref={ref => {
                            this.paramRegionSection = ref;
                        }}
                    >
                        <BI.Label height={CONSTANTS.AREA_SIZE} text={BI.i18nText('BI-Design_Actual_Value')} />
                        <BI.Single
                            height={CONSTANTS.AREA_SIZE}
                            cls="region-area bi-background"
                            warningTitle={BI.i18nText('BI-Design_Please_Drop_To_Actual_Region')}
                            render={() => (
                                <BI.VirtualGroup
                                    cls="dimension-region-container region-block full-size"
                                    ref={ref => {
                                        this.paramFields = ref;
                                    }}
                                    layouts={[<BI.VerticalAdaptLayout lgap={CONSTANTS.REGION_DIMENSION_GAP} />]}
                                >
                                    {this.getParamsWithWatermark()}
                                </BI.VirtualGroup>
                            )}
                        />
                    </BI.VerticalAdaptLayout>
                </el>
                <BI.IconChangeButton
                    height={CONSTANTS.TRIGGER_BUTTON_HEIGHT}
                    title={BI.i18nText('BI-Design_Bind_Actual_Value')}
                    invisible={() => !this.model.showParameterFieldsOption}
                    $point={BI.BICst.POINT.DESIGN_CONTROL_WIDGET_SELECT_ACTUAL_VALUE}
                    cls="button-ignore"
                    iconCls={() => (this.model.parameterRegionOpen ? 'common-pull-up-font' : 'common-pull-down-font')}
                    handler={() => {
                        this.store.setParameterRegionOpen();
                    }}
                />
            </BI.VerticalLayout>
        );
    }

    private getDimsWithWatermark() {
        const items = this.model.dimensionItems;
        if (isEmptyArray(items)) {
            return items.concat([
                <BI.Label
                    height={CONSTANTS.EMPTY_TEXT_HEIGHT}
                    cls="bi-tips"
                    key="bi-tips"
                    text={BI.i18nText('BI-Design_Drop_Fields_From_Left')}
                    invisible={() => this.model.dropPlaceholderVisible}
                />,
            ]);
        }

        return items;
    }

    private getParamsWithWatermark() {
        const items = this.model.paramItems;
        if (isEmptyArray(items)) {
            return items.concat([
                <BI.Label
                    height={CONSTANTS.EMPTY_TEXT_HEIGHT}
                    cls="bi-tips"
                    text={BI.i18nText('BI-Design_Drop_Fields_From_Left')}
                    invisible={() => this.model.dropPlaceholderVisible}
                />,
            ]);
        }

        return items;
    }

    private getDropFieldOption(regionType: RegionType) {
        let mousemover: any;
        const placeholder = this.createPlaceholder();
        const regionElement =
            regionType === RegionType.DIM_REGION
                ? this.dimRegionSection.element
                : regionType === RegionType.PARAM_REGION
                ? this.paramRegionSection.element
                : this.controlPane.element;
        const buttons = regionType === RegionType.PARAM_REGION ? this.paramFields : this.dimensions;
        const checkParamUnavailable = () => regionType === RegionType.PARAM_REGION && !this.model.paramAvailable;
        let flagOut: boolean = false;

        return {
            accept: '.bi-components-select-control-pane-field-item',
            tolerance: 'pointer',
            cursorAt: BI.BICst.DRAG_FIELD_CURSORAT,
            drop: (_event: MouseEvent, ui: any) => {
                if (mousemover) {
                    $(document).unbind('mousemove', mousemover);
                }
                mousemover = null;

                if (checkParamUnavailable()) {
                    return;
                }

                const helper = ui.helper;
                const fields: any[] = helper.data('fields');
                this.diffTableCheck(
                    fields,
                    () => {
                        this.addToRegion(fields, this.getDropIdx(placeholder), regionType);
                    },
                    () => {
                        $(placeholder).remove();
                        this.store.showDropPlaceholder(false);
                    }
                );
            },
            over: () => {
                flagOut = false;

                if (mousemover) {
                    $(document).unbind('mousemove', mousemover);
                }

                if (checkParamUnavailable()) {
                    return;
                }

                mousemover = (e: MouseEvent) => {
                    if (flagOut) {
                        return;
                    }

                    if (regionType !== RegionType.CONTROL_REGION) {
                        insertDropPlaceholder(buttons, e, placeholder, regionElement);
                        this.store.showDropPlaceholder(true);
                    }
                };

                $(document).bind('mousemove', mousemover);
            },
            out: () => {
                flagOut = true;

                $(placeholder).remove();
                this.store.showDropPlaceholder(false);

                if (mousemover) {
                    $(document).unbind('mousemove', mousemover);
                }

                mousemover = null;
            },
            activate: () => {
                addRegionBorder(regionElement);
            },
            deactivate: () => {
                removeRegionBorder(regionElement);
            },
        };
    }

    private getSortFieldOption(regionType: RegionType) {
        const isParamRegion = regionType === RegionType.PARAM_REGION;
        const region = isParamRegion ? this.paramFields : this.dimensions;

        let dId: string = '';

        const checkInArea = (event: MouseEvent) => region.element.__isMouseInBounds__(event);

        let mousemover: any;
        const getMeasurePoolHelper = this.model.templateHelper!.getMeasurePoolHelper();

        return {
            tolerance: 'pointer',
            cursorAt: BI.BICst.DRAG_FIELD_CURSORAT,
            items: '.bi-component-select-control-pane-dimension-item',
            scroll: false,
            placeholder: {
                element: () => this.createPlaceholder(),
                update: () => {},
            },
            helper: (_event: MouseEvent, $currentItem: any) => {
                let help: any;
                if (isParamRegion) {
                    const fieldId = $currentItem.attr('fieldId');
                    help = BI.createWidget(
                        <BI.Helper
                            width={120}
                            height={20}
                            textAlign="left"
                            cls="dimension-capsule-helper bi-capsule-border field-draggable bi-card"
                            text={getMeasurePoolHelper.getFieldNameById(fieldId)}
                            attributes={{
                                fieldId,
                            }}
                        />
                    );
                } else {
                    const dimensionId = $currentItem.attr('dimensionId');
                    help = BI.createWidget(
                        <BI.Helper
                            width={120}
                            height={20}
                            textAlign="left"
                            cls="dimension-capsule-helper bi-capsule-border field-draggable bi-card"
                            text={getMeasurePoolHelper.getFieldNameById(this.model.dimensions[dimensionId].fieldId)}
                            attributes={{
                                dimensionId,
                            }}
                        />
                    );
                }
                BI.createWidget(
                    <BI.AbsoluteLayout element={region}>
                        <el>{help}</el>
                    </BI.AbsoluteLayout>
                );

                return help.element;
            },
            update: () => {
                if (isParamRegion) {
                    return;
                }

                const dimensions = region.element.sortable('toArray', { attribute: 'dimensionId' });
                this.store.setView(dimensions);
            },
            start: (_event: MouseEvent, ui: any) => {
                dId = isParamRegion ? ui.helper.attr('fieldId') : ui.helper.attr('dimensionId');

                if (mousemover) {
                    $(document).unbind('mousemove', mousemover);
                }

                mousemover = (e: MouseEvent) => {
                    if (dId && !checkInArea(e)) {
                        ui.helper.addClass('delete-draggable');
                    } else {
                        ui.helper.removeClass('delete-draggable');
                    }
                };
                $(document).bind('mousemove', mousemover);
            },
            stop: (event: MouseEvent) => {
                if (mousemover) {
                    $(document).unbind('mousemove', mousemover);
                }

                const inArea = checkInArea(event);

                if (!inArea) {
                    isParamRegion ? this.store.clearParameterFields() : this.store.deleteDimensionByDId(dId);
                }

                mousemover = null;
            },
            over: () => {},
        };
    }

    private createPlaceholder() {
        const holder = BI.createWidget(<BI.Layout width={118} height={18} cls="ui-sortable-place-holder-region" />);
        holder.element.css({ float: 'left', margin: '5px 0px 5px 10px' });

        return holder.element;
    }

    private diffTableCheck(fields: any[], success: Function, complete: Function) {
        if (this.model.allowMultiTable) {
            success();
            complete();

            return;
        }

        const fIds = map(fields, 'id').concat(map(this.model.dimensions, 'fieldId'));

        const diffTable =
            size(
                uniq(
                    filter(
                        map(fIds, (_index, fieldId) => BI.Utils.getOriginTableNameById(fieldId)),
                        (_index, tableName) => isNotEmptyString(tableName) && isNotNull(tableName)
                    )
                )
            ) > 1;

        if (diffTable) {
            const POPOVER_ID = UUID();
            BI.Popovers.create(
                POPOVER_ID,
                <BI.BarPopover
                    container={`#${this.model.templateHelper?.getId()}`}
                    size="small"
                    header={BI.i18nText('BI-Basic_Prompt')}
                    body={
                        <BI.CenterAdaptLayout>
                            <BI.VerticalAdaptLayout>
                                <BI.IconLabel
                                    width={50}
                                    height={50}
                                    cls="warning-del-font exit-warning-font icon-size-50"
                                />
                                <BI.DefaultLayout width={20} height={2} />
                                <BI.VerticalLayout>
                                    <BI.Label
                                        cls="marked-red"
                                        textAlign="left"
                                        whiteSpace="normal"
                                        text={BI.i18nText('BI-Basic_Sure_To_Clear_Fields')}
                                    />
                                    <BI.Label
                                        textAlign="left"
                                        whiteSpace="normal"
                                        text={BI.i18nText('BI-Basic_Only_Support_One_Table')}
                                    />
                                </BI.VerticalLayout>
                            </BI.VerticalAdaptLayout>
                        </BI.CenterAdaptLayout>
                    }
                    listeners={[
                        {
                            eventName: BI.Popover.EVENT_CLOSE,
                            action: () => {
                                complete();
                                BI.Popovers.remove(POPOVER_ID);
                            },
                        },
                        {
                            eventName: BI.Popover.EVENT_CONFIRM,
                            action: () => {
                                this.store.resetSelectFieldState();
                                success();
                                complete();
                                BI.Popovers.remove(POPOVER_ID);
                            },
                        },
                    ]}
                />
            ).open(POPOVER_ID);
        } else {
            success();
            complete();
        }
    }

    private addToRegion(fields: any[], index: number, regionType: RegionType) {
        // BI-53545 若触发清空之前选中字段，实际值字段框要灰化，这时不该再往实际值字段框内拖入字段。
        if (regionType === RegionType.PARAM_REGION) {
            if (!this.model.paramAvailable) {
                return;
            }
            this.store.addToParameterFields(fields);

            return;
        }
        this.store.addToRegion(fields, index, regionType === RegionType.DIM_REGION);
    }

    private getDropIdx(placeholder: any) {
        if (placeholder.next().length === 0) {
            return this.model.dimensionItems.length;
        }
        const nextDid = placeholder.next().attr('dimensionId');

        return indexOf(this.model.view[BI.BICst.REGION.DIMENSION1], nextDid);
    }
}
