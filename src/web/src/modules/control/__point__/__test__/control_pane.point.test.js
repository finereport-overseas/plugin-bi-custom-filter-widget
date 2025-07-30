/**
 * Created by astronaut007 on 2019/12/23
 */
describe("bi.model.components.select.control_pane.point.test", function () {
    var tmp;
    beforeEach(function () {
        tmp = Fix.Test.stub(BI.Utils, "getTableFields4Design");
    });

    afterEach(function () {
        tmp.restore();
    });
    /**
     * test_author_imp
     */
    it("E03199 切换表是否有字段选中", function (done) {
        Fix.Test.pointTestHelper({
            id: "E03199",
            options: { "widgetType": 32, "widget": {wId: "123", dimensions: { a: {} }, tableName: "table" } },
            context: { dimensions: { "a": {} } },
            type: "bi.model.components.select.control_pane",
            action: function (store) {
                store.getFields({});
            }
        }, function (data) {
            expect(data).eql({
                "id": "E03199",
                "target": "123",
                "describe": {
                    "param": {
                        E03199_1: 1
                    }
                }
            });

            done();
        });
    });

    /**
     * test_author_Zhenfei.Li
     */
    it("E08434", function (done) {
        Fix.Test.pointTestHelper({
            id: "E08434",
            options: { widget: { wId: "wId", dimensions: { "dId": { type: 2 } } } },
            type: "bi.model.components.select.control_pane",
            action: function (store) {
                store.deleteDimensionByDId("dId");
            }
        }, function (data) {
            expect(data).eql({
                "id": "E08434",
                "target": "wId",
                "describe": {
                    "param": {
                        E08434_1: 2
                    }
                }
            });

            done();
        });
    });

    /**
     *   test_author_imp
     */
    it("E06619", function (done) {
        BI.pool = {
            dataPool: {
                tables: {
                    table_A: {
                        fieldsLabel: [{
                            id: "nodeId",
                            content: [],
                            value: "分组"
                        }]
                    }
                }
            }
        };
        BI.designModel = {
            widgets: { wId: { wId: "wId", tableName: "table_A" } }
        };
        Fix.Test.pointTestHelper({
            id: "E06619",
            type: "bi.model.components.select.control_pane.switcher",
            options: BI.designModel.widgets.wId,
            action: function (store) {
                store.setSelectedWId("wId");
                store.setNodeOpenState("nodeId", true);
            }
        }, function (data) {
            expect(data).to.eql({
                id: "E06619",
                describe: {
                    param: {
                        E06619_1: 4,
                        E06619_2: 1,
                        E06619_3: "分组"
                    }
                }
            });
            done();
        });
    });
});
