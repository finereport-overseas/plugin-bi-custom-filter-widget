/**
 * @author: Teller
 * @createdAt: 2018/11/11 3:06 PM
 */
!(function () {
    BI.point("bi.model.components.select.control_pane", "setShowPreviewPopover", function (v) {
        if (v !== false) {
            BI.Utils.saveAnalysisOperator({
                id: "E03198"
            });
        }
    });

    BI.point("bi.model.components.select.control_pane", "resetShowType", function (v) {

        var SHOW = {
            DATA_LIST: 1,
            TABLES: 2
        };
        switch (v) {
            case SHOW.DATA_LIST:
                BI.Utils.saveAnalysisOperator({
                    id: "E06267",
                    target: this.model.wId
                });
                break;
            case SHOW.TABLES:
                BI.Utils.saveAnalysisOperator({
                    id: "E06266",
                    target: this.model.wId
                });
                break;
            default:
                break;
        }
    });

    BI.point("bi.model.components.select.control_pane", "addToParameterFields", function (fields) {
        var id = "E08440";
        var field = fields[0];
        BI.Utils.saveAnalysisOperator({
            id: id,
            target: this.model.wId,
            comment: field.id
        });
    });

    BI.point("bi.model.components.select.control_pane", "clearParameterFields", function () {
        var id = "E08441";
        var param = {};
        var fieldId = BI.get(this.model.parameterFields[0], "fieldId");
        param["E08441_1"] = this.options.templateHelper.getWidgetHelper(this.model.wId)?.isDimTargetByFieldId(this.model.id, fieldId) ? 2 : 1;
        BI.Utils.saveAnalysisOperator({
            id: id,
            target: this.model.wId,
            comment: fieldId,
            describe: {
                param: param
            }
        });
    });

    BI.point("bi.model.components.select.control_pane", "setWidgetValue", function (newValue) {
        var id = "";
        if (this.model.type === BICst.DESIGN.WIDGET.NUMBER) {
            var param = {};
            var oldValue = this.model.value || {};
            var diffKey;
            BI.some(newValue, function (key, value) {
                diffKey = key;
                return value !== (oldValue[key] || "");
            });
            if (diffKey === "min" || diffKey === "max") {
                id = "E08449";
                param["E08449_1"] = diffKey === "min" ? 1 : 2;
            } else {
                id = "E08450";
                param["E08450_1"] = newValue[diffKey] === false ? 1 : 2;
            }
            BI.isNotEmptyString(id) && BI.Utils.saveAnalysisOperator({
                id: id,
                target: this.model.wId,
                describe: {
                    param: param
                }
            });
        }

        if (this.model.type === BICst.DESIGN.WIDGET.INTERVAL_SLIDER) {
            id = "E08451";
            BI.isNotEmptyString(id) && BI.Utils.saveAnalysisOperator({
                id: id,
                target: this.model.wId
            });
        }
    });

    BI.point("bi.model.components.select.control_pane", "getFields", function () {
        BI.Utils.saveAnalysisOperator({
            id: "E03199",
            target: this.model.wId,
            describe: {
                param: {
                    E03199_1: BI.size(this.model.dimensions) === 0 ? 2 : 1
                }
            }
        });
    });

    BI.point("bi.model.components.select.control_pane", "addToRegion", function () {
        BI.Utils.saveAnalysisOperator({
            id: "E04424",
            target: this.model.wId
        });
    });

    BI.point("bi.model.components.select.control_pane", "setKeyword", function () {
        BI.Utils.saveAnalysisOperator({
            id: "E04417",
            target: this.model.wId,
            describe: {
                param: {
                    E04417_1: 3
                }
            }
        });
    });

    BI.point("bi.model.components.select.control_pane", "setWidgetValue", function (v) {
        var self = this;
        function saveDatePoint (v) {
            // 【时间类】
            var id = "E08452";
            var param = {};
            if (v && v.type === 2) {
                // 动态时间
                param["E08452_1"] = 2;
                param["E08452_2"] = BI.isNotNull(v.value.year) ? 1 : 2;
                param["E08452_3"] = BI.isNotNull(v.value.quarter) ? 1 : 2;
                param["E08452_4"] = BI.isNotNull(v.value.month) ? 1 : 2;
                param["E08452_5"] = BI.isNotNull(v.value.week) ? 1 : 2;
                param["E08452_6"] = BI.isNotNull(v.value.day) ? 1 : 2;
                param["E08452_7"] = BI.isNotNull(v.value.workDay) ? 1 : 2;
                param["E08452_9"] = 0;
                if (BI.isNull(v.value.day) && BI.isNull(v.value.workDay) && v.value.position) {
                    if (BI.isNotNull(v.value.year)) {
                        param["E08452_9"] = v.value.position === 2 ? 2 : 3;
                    }
                    if (BI.isNotNull(v.value.quarter)) {
                        param["E08452_9"] = v.value.position === 2 ? 4 : 5;
                    }
                    if (BI.isNotNull(v.value.month)) {
                        param["E08452_9"] = v.value.position === 2 ? 6 : 7;
                    }
                    if (BI.isNotNull(v.value.week)) {
                        param["E08452_9"] = v.value.position === 2 ? 8 : 9;
                    }
                    v.value.position === 1 && (param["E08452_9"] = 1);
                }
            } else {
                // 静态时间
                param["E08452_1"] = 1;
                param["E08452_2"] = 0;
                param["E08452_3"] = 0;
                param["E08452_4"] = 0;
                param["E08452_5"] = 0;
                param["E08452_6"] = 0;
                param["E08452_7"] = 0;
                param["E08452_9"] = 0;
            }
            param["E08452_10"] = self.model.type;
            BI.Utils.saveAnalysisOperator({
                id: id,
                target: self.model.wId,
                describe: {
                    param: param
                }
            });
        }

        var dateWidgets = [
            BICst.DESIGN.WIDGET.YEAR,
            BICst.DESIGN.WIDGET.QUARTER,
            BICst.DESIGN.WIDGET.MONTH,
            BICst.DESIGN.WIDGET.DATE,
            BICst.DESIGN.WIDGET.DATE_PANE
        ];
        var dateWidgetsWithInterval = [
            BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
            BICst.DESIGN.WIDGET.DATE_INTERVAL
        ];
        if (BI.contains(dateWidgets, this.model.type)) {
            saveDatePoint(v);
        } else if (BI.contains(dateWidgetsWithInterval, this.model.type)) {
            v && saveDatePoint(v.start);
            v && saveDatePoint(v.end);
        }
    });

    BI.point("bi.model.components.select.control_pane", "setWidgetValue", function (v) {
        // 【文本类】
        var id = "E08461";
        var param = {};
        var stringWidgets = [
            BICst.DESIGN.WIDGET.STRING,
            BICst.DESIGN.WIDGET.TREE,
            BICst.DESIGN.WIDGET.STRING_LIST,
            BICst.DESIGN.WIDGET.TREE_LIST,
            BICst.DESIGN.WIDGET.TREE_LABEL
        ];
        if (BI.contains(stringWidgets, this.model.type)) {
            param["E08461_1"] = this.model.type;
            if (BI.isNull(v)) {
                return;
            }
            // 单值、多值、所有值
            if (v.type === 2) {
                if (BI.isEmptyArray(v.assist)) {
                    return;
                }
                param["E08461_2"] = BI.isEmptyArray(v.value) ? 3 : BI.size(v.assist) > 1 ? 2 : 1;
            } else {
                if (BI.isEmptyArray(v.value)) {
                    return;
                }
                param["E08461_2"] = BI.isEmptyArray(v.assist) ? 3 : BI.size(v.value) > 1 ? 2 : 1;
            }
            BI.Utils.saveAnalysisOperator({
                id: id,
                target: this.model.wId,
                describe: {
                    param: param
                }
            });
        }
    });

    BI.point("bi.model.components.select.control_pane", "changeTitle", function (v) {
        var name = v.name.replaceAll(BICst.REGULAR_STRING.HTML_ONLY_STYLE_TAG, "").replaceAll(BICst.REGULAR_STRING.HTML_TAG_NO_PBR, "");
        BI.Utils.saveAnalysisOperator({
            id: "E07129",
            target: this.model.wId,
            describe: {
                param: {
                    E07129_5: 12,
                    E07129_6: v.nameStyleType,
                    E07129_11: name.length,
                    E07129_12: 0,
                    E07129_13: 0
                }
            }
        });
    });
})();
