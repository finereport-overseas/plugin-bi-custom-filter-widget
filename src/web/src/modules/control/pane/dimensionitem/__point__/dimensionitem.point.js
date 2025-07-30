/*
 * @Author: Zhenfei.Li
 * @Date: 2019-11-22 16:06:31
 * @Maintainers: Zhenfei.Li
 * @LastEditTime: 2019-12-13 15:02:46
 */
!(function () {
    function savePoint (type) {
        var id = "E08435";
        var param = {};
        param["E08435_1"] = type;
        switch (this.options.templateHelper.getWidgetHelper(this.model.wId).getFieldTypeByDimensionType(this.model.dimension.type)) {
            case BICst.COLUMN.STRING:
                param["E08435_2"] = 1;
                break;
            case BICst.COLUMN.NUMBER:
                param["E08435_2"] = 2;
                break;
            case BICst.COLUMN.DATE:
                param["E08435_2"] = 3;
                break;
            default:
                break;
        }
        BI.Utils.saveAnalysisOperator({
            id: id,
            target: this.model.wId,
            describe: {
                param: param
            }
        });
    }

    BI.point("bi.model.component.select.control_pane.dimension_item", "setDimensionSort", function (options) {
        var type;
        var isCurrentField = options.targetFieldId === this.model.currentFieldId;
        switch (options.type) {
            case BICst.DESIGN.SORT.FILTER_ASC:
                type = isCurrentField ? 1 : 3;
                break;
            case BICst.DESIGN.SORT.FILTER_DESC:
                type = isCurrentField ? 2 : 4;
                break;
            case BICst.DESIGN.SORT.FILTER_CUSTOM:
                type = 5;
                break;
            default:
                break;
        }
        savePoint.call(this, type);
    });

    BI.point("bi.model.component.select.control_pane.dimension_item", "setFilter", function () {
        savePoint.call(this, 6);
    });

    BI.point("bi.model.component.select.control_pane.dimension_item", "deleteDimension", function () {
        savePoint.call(this, 7);
    });
})();
