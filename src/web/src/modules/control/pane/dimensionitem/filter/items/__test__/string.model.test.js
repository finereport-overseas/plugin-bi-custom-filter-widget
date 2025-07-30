/**
 * @author windy
 * @version 2.0
 * Created by windy on 2020/4/15
 */
describe('control.dimension.string.model.test', function () {
    before(function () {
        BI.designModel = {
            "widgets": {
                "c0acd146c9dfc2c8": {
                    "wId": "c0acd146c9dfc2c8",
                    "type": 32,
                    "name": "文本下拉",
                    "view": {
                        "10000": [
                            "77db37417f01b028"
                        ]
                    },
                    "dimensions": {
                        "77db37417f01b028": {
                            "id": "77db37417f01b028",
                            "fieldId": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]",
                            "name": "合同类型",
                            "type": 1,
                            "filter": {
                                "targetId": "77db37417f01b028",
                                "filterType": 3,
                                "filterValue": ""
                            }
                        }
                    }
                }
            }
        };
    });

    /**
     * test_author_windy
     */
    it('all', function () {
        Fix.Test.makeContext({
            dimension: {
                "id": "77db37417f01b028",
                "fieldId": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]",
                "name": "合同类型",
                "type": 1,
                "filter": {
                    "targetId": "77db37417f01b028",
                    "filterType": 3,
                    "filterValue": ""
                }
            }
        }, function () {
            var model = BI.Models.getModel("bi.model.design.control.dimension.filter.string", {
                filterType: 3,
                filterValue: ""
            });
            model.setFilterType(5);
            model.setFilterValue("3");
            expect(model.model.filterValue).to.equal("3");
        });
    });
});