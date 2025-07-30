/*
 * @Author: Zhenfei.Li
 * @Date: 2019-11-22 11:35:42
 * @Maintainers: Zhenfei.Li
 * @LastEditTime: 2020-04-14 14:33:51
 */
!(function () {
    BI.point("bi.model.components.select.control_pane", "deleteDimensionByDId", function (dId) {
        var id = "E08434";
        var param = {};
        var widgetHelper = this.options.templateHelper.getWidgetHelper();
        switch (widgetHelper.getFieldTypeByDimensionType(this.model.dimensions[dId].type)) {
            case BICst.COLUMN.DATE:
                param["E08434_1"] = 1;
                break;
            case BICst.COLUMN.NUMBER:
                param["E08434_1"] = 2;
                break;
            case BICst.COLUMN.STRING:
                param["E08434_1"] = 3;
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
    });

    BI.point("bi.mixin.components.select.general_pane", "setNodeOpenState", function (id, state) {
        var fieldsLabel = this.options.templateHelper.getPoolHelper().getTableFieldsLabelFromPool(this.model.tableName);
        BI.Utils.saveAnalysisOperator({
            id: "E06619",
            describe: {
                param: {
                    E06619_1: 4,
                    E06619_2: state ? 1 : 2,
                    E06619_3: BI.Utils.getFieldLabelName(id, fieldsLabel)
                }
            }
        });
    });
})();
