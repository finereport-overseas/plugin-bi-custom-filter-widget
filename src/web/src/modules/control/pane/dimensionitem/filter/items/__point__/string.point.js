/**
 * @author windy
 * @version 5.1.2
 * Created by windy on 2019/11/11
 */

!(function () {

    BI.point("bi.model.design.control.dimension.filter.string", "setFilterType", function (v) {
        var type = 0;
        switch (v) {
            case BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE:
                type = 1;
                break;
            case BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_VALUE:
                type = 2;
                break;
            case BICst.ANALYSIS_FILTER_STRING.CONTAIN:
                type = 3;
                break;
            case BICst.ANALYSIS_FILTER_STRING.NOT_CONTAIN:
                type = 4;
                break;
            case BICst.ANALYSIS_FILTER_STRING.IS_NULL:
                type = 5;
                break;
            case BICst.ANALYSIS_FILTER_STRING.NOT_NULL:
                type = 6;
                break;
            case BICst.ANALYSIS_FILTER_STRING.BEGIN_WITH:
                type = 7;
                break;
            case BICst.ANALYSIS_FILTER_STRING.NOT_BEGIN_WITH:
                type = 8;
                break;
            case BICst.ANALYSIS_FILTER_STRING.END_WITH:
                type = 9;
                break;
            case BICst.ANALYSIS_FILTER_STRING.NOT_END_WITH:
                type = 10;
                break;
            default:
                type = 0;

        }
        BI.Utils.saveAnalysisOperator({
            id: "E021135",
            describe: {
                param: {
                    E021135_1: type
                }
            }
        });
    });

    BI.point("bi.model.design.control.dimension.filter.string", "setFilterValue", function (v) {
        v = BI.deepClone(v) || {};
        v.type = v.type || 1;
        v.value = v.value || [];
        var hasSelect = (v.type === 1 && BI.isNotEmptyArray(v.value)) || v.type === 2;
        if (this.model.filterType === BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE ||
            this.model.filterType === BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_VALUE) {
            BI.Utils.saveAnalysisOperator({
                id: "E021137",
                describe: {
                    param: {
                        E021137_1: hasSelect ? 1 : 2,
                        E021137_2: v.type === 2 ? 1 : 2
                    }
                }
            });
        }
    });

})();