describe("dimensionitem.model.01.test", function () {
    describe("dimensionitem.model -- computed", function () {
        before(function () {
            BI.pool = {
                "transferPool": {
                    "tables": {
                        "DEMO_CAPITAL_RETURN": "合同回款事实表",
                        "DEMO_PRODUCT": "产品名称维度",
                        "DEMO_CONTRACT": "合同事实表",
                        "DEMO_SALE_ACTIVITY": "销售事实表",
                        "DEMO_HR_SALESMAN": "销售员维度表",
                        "DEMO_CUSTOMER": "客户维度表",
                        "分析表": "KPI指标项",
                        "DEMO_REGION": "分公司维度表",
                        "地区数据分析": "地区数据分析",
                        "FRDemo_S产品": "FRDemo_S产品"
                    },
                    "fields": {
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME": "客户经理",
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT": "区域经理",
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]REGION": "销售区域"
                    }
                },
                "dataPool": {
                    "tables": {
                        "DEMO_HR_SALESMAN": {
                            "name": "DEMO_HR_SALESMAN",
                            "transferName": "销售员维度表",
                            "tableName": "DEMO_HR_SALESMAN",
                            "fields": [
                                {
                                    "id": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME",
                                    "name": "SALES_NAME",
                                    "type": 16,
                                    "size": 32,
                                    "enable": true,
                                    "usable": true,
                                    "transferName": "客户经理",
                                    "fieldGroupType": 0
                                },
                                {
                                    "id": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                                    "name": "SALES_PARENT",
                                    "type": 16,
                                    "size": 32,
                                    "enable": true,
                                    "usable": true,
                                    "transferName": "区域经理",
                                    "fieldGroupType": 0
                                },
                                {
                                    "id": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]REGION",
                                    "name": "SALES_REGION",
                                    "type": 16,
                                    "size": 32,
                                    "enable": true,
                                    "usable": true,
                                    "transferName": "销售区域",
                                    "fieldGroupType": 0
                                }
                            ]
                        }
                    },
                    "relations": {}
                },
            };

            BI.designModel = {
                "widgets": {
                    "ce24073c3001e6b1": {
                        "wId": "ce24073c3001e6b1",
                        "type": 32,
                        "name": "文本下拉",
                        "timeStamp": 1586315227114,
                        "view": {
                            "10000": [
                                "17d4fb60b378e5ae"
                            ]
                        },
                        "sort": "asc",
                        "dimensions": {
                            "17d4fb60b378e5ae": {
                                "id": "17d4fb60b378e5ae",
                                "fieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                                "name": "区域经理",
                                "type": 1,
                                "sort": {
                                    "type": 6,
                                    "targetFieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT"
                                },
                                "filter": {}
                            }
                        },
                        "value": null,
                        "tableName": "DEMO_HR_SALESMAN"
                    }
                },
            }
        });

        /**
         *   test_author_fay
         */
        it("computed", function () {
            Fix.Test.makeContext({
                widget: BI.designModel.widgets["ce24073c3001e6b1"],
                dimensions: BI.designModel.widgets["ce24073c3001e6b1"].dimensions,
                view: BI.designModel.widgets["ce24073c3001e6b1"].view,
                type: 32,
                sort: "asc"
            }, function () {
                var model = BI.Models.getModel("bi.model.component.select.control_pane.dimension_item", {
                    dId: "17d4fb60b378e5ae"
                });

                model.initData(BI.emptyFn);

                expect(model.model.selectedTable).to.eql("DEMO_HR_SALESMAN");
                expect(model.model.fieldNameMap).to.eql({
                    "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME": "客户经理",
                    "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT": "区域经理",
                    "DEMO[5f]HR[5f]SALESMAN_SALES[5f]REGION": "销售区域"
                });
                expect(model.model.dimension).to.eql({
                    "id": "17d4fb60b378e5ae",
                    "fieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                    "name": "区域经理",
                    "type": 1,
                    "sort": {
                        "type": 6,
                        "targetFieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT"
                    },
                    "filter": {}
                });
                expect(model.model.currentFieldId).to.eql("DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT");
                expect(model.model.displayName).to.eql("区域经理");
                expect(model.model.sourceTableDisplayName).to.eql("");
                expect(model.model.tipText).to.eql("区域经理" + "\n" + BI.i18nText("BI-Design_Source_Table"));
                expect(model.model.nameState).to.eql(0);
                expect(model.model.nameValid).to.eql(true);
                expect(model.model.nameMarkCls).to.eql("");
                expect(model.model.nameTipType).to.eql("success");
                expect(model.model.nameWarningText).to.eql("");
                expect(model.model.hasSortOption).to.eql(true);
                expect(model.model.hasFilterOption).to.eql(true);
                expect(model.model.isEditable).to.eql(true);
                expect(model.model.items.length).to.eql(3);
                expect(model.model.childrenItems).to.eql([
                    {
                        "text": "区域经理",
                        "$testId": "bi-component-select-control-pane-dimension-item-sort-item",
                        "value": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                        "cls": "dot-e-font"
                    },
                    {
                        "text": "客户经理",
                        "$testId": "bi-component-select-control-pane-dimension-item-sort-item",
                        "value": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME",
                        "cls": "dot-e-font"
                    },
                    {
                        "text": "销售区域",
                        "$testId": "bi-component-select-control-pane-dimension-item-sort-item",
                        "value": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]REGION",
                        "cls": "dot-e-font"
                    }
                ]);
                expect(model.model.showFilter).to.eql(false);
            });

        });
    })

    describe("dimensionitem.model -- action", function () {
        before(function () {
            BI.pool = {
                "authPool": {},
                "transferPool": {
                    "tables": {
                        "DEMO_CAPITAL_RETURN": "合同回款事实表",
                        "DEMO_PRODUCT": "产品名称维度",
                        "DEMO_CONTRACT": "合同事实表",
                        "DEMO_SALE_ACTIVITY": "销售事实表",
                        "DEMO_HR_SALESMAN": "销售员维度表",
                        "DEMO_CUSTOMER": "客户维度表",
                        "分析表": "KPI指标项",
                        "DEMO_REGION": "分公司维度表",
                        "地区数据分析": "地区数据分析",
                        "FRDemo_S产品": "FRDemo_S产品"
                    },
                    "fields": {
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME": "客户经理",
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT": "区域经理",
                        "DEMO[5f]HR[5f]SALESMAN_SALES[5f]REGION": "销售区域"
                    }
                },
                "dataPool": {
                    "tables": {
                        "DEMO_HR_SALESMAN": {
                            "name": "DEMO_HR_SALESMAN",
                            "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                            "transferName": "销售员维度表",
                            "tableName": "DEMO_HR_SALESMAN",
                            "fields": [
                                {
                                    "id": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                                    "name": "SALES_PARENT",
                                    "type": 16,
                                    "size": 32,
                                    "enable": true,
                                    "usable": true,
                                    "transferName": "区域经理",
                                    "fieldGroupType": 0
                                }
                            ]
                        }
                    },
                    "abnormalTables": [],
                    "relations": {}
                },
            };

            BI.designModel = {
                "widgets": {
                    "ce24073c3001e6b1": {
                        "wId": "ce24073c3001e6b1",
                        "type": 32,
                        "timeStamp": 1586315227114,
                        "view": {
                            "10000": [
                                "17d4fb60b378e5ae"
                            ]
                        },
                        "sort": "asc",
                        "dimensions": {
                            "17d4fb60b378e5ae": {
                                "id": "17d4fb60b378e5ae",
                                "fieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                                "name": "区域经理",
                                "type": 1,
                                "sort": {
                                    "type": 6,
                                    "targetFieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT"
                                },
                                "filter": {}
                            }
                        },
                        "value": null,
                        "tableName": "DEMO_HR_SALESMAN"
                    }
                },
            }
        });

        /**
         *   test_author_fay
         */
        it("action", function () {
            Fix.Test.makeContext({
                widget: BI.designModel.widgets["ce24073c3001e6b1"],
                dimensions: BI.designModel.widgets["ce24073c3001e6b1"].dimensions,
                view: BI.designModel.widgets["ce24073c3001e6b1"].view,
                type: 32,
                sort: "asc"
            }, function () {
                var tmp = BI.Utils.getWidgetData;
                BI.Utils.getWidgetData = function () {
                    return {
                        data: {
                            items: []
                        }
                    }
                };
                var model = BI.Models.getModel("bi.model.component.select.control_pane.dimension_item", {
                    dId: "17d4fb60b378e5ae"
                });

                model.getData(BI.emptyFn);

                model.updateDimensionName();
                model.setDimensionSort({
                    "type": 6,
                    "targetFieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]NAME"
                });
                model.setFilter({
                    "targetId": "17d4fb60b378e5ae",
                    "filterType": 1,
                    "filterValue": {
                        "type": 1,
                        "value": []
                    }
                });
                expect(model.model.sort).to.eql("asc");
                expect(model.model.hasFilterOption).to.eql(true);

                model.deleteDimension();
                expect(model.model.widget.dimensions).to.eql({});

                BI.Utils.getWidgetData = tmp;
            });

        });
    })

    describe("dimensionitem.model -- others", function () {
        before(function () {
            BI.pool = {
                "dataPool": {
                    "tables": {
                    },
                },
            };

            BI.designModel = {
                "widgets": {
                    "ce24073c3001e6b1": {
                        "wId": "ce24073c3001e6b1",
                        "type": 32,
                        "name": "文本下拉",
                        "view": {
                            "10000": [
                                "17d4fb60b378e5ae"
                            ]
                        },
                        "sort": "asc",
                        "dimensions": {
                            "17d4fb60b378e5ae": {
                                "id": "17d4fb60b378e5ae",
                                "fieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT",
                                "name": "区域经理",
                                "type": 1,
                                "sort": {
                                    "type": 6,
                                    "targetFieldId": "DEMO[5f]HR[5f]SALESMAN_SALES[5f]PARENT"
                                },
                                "filter": {}
                            }
                        },
                        "value": null,
                        "tableName": "DEMO_HR_SALESMAN"
                    }
                },
            }
        });

        /**
         *   test_author_fay
         */
        it("initData", function () {
            Fix.Test.makeContext({
                widget: BI.designModel.widgets["ce24073c3001e6b1"],
                dimensions: BI.designModel.widgets["ce24073c3001e6b1"].dimensions,
                view: BI.designModel.widgets["ce24073c3001e6b1"].view,
                type: 32,
                sort: "asc"
            }, function () {
                var tmp = BI.Utils.getTableFields4Design;
                BI.Utils.getTableFields4Design = function (data, call) {
                    return call({
                        data: {
                            fields: []
                        }
                    });
                };
                var model = BI.Models.getModel("bi.model.component.select.control_pane.dimension_item", {
                    dId: "17d4fb60b378e5ae"
                });

                model.initData(BI.emptyFn);

                expect(model.model.nameMarkCls).to.eql(" marked-red");
                expect(model.model.nameTipType).to.eql("warning");
                BI.Utils.getTableFields4Design = tmp;
            });

        });
    })
});