describe("control_pane.model.test.01", function () {

    before(function () {
        BI.pool = {
            "transferPool": {
                "tables": {
                    "DEMO_CONTRACT": "合同事实表"
                },
                "fields": {
                    "DEMO[5f]CONTRACT_[603b][91d1][989d]": "合同金额",
                    "DEMO[5f]CONTRACT_[5408][540c]ID": "合同ID",
                    "DEMO[5f]CONTRACT_[5ba2][6237]ID": "客户ID",
                    "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]": "合同类型",
                    "DEMO[5f]CONTRACT_[5408][540c][4ed8][6b3e][7c7b][578b]": "合同付款类型",
                    "DEMO[5f]CONTRACT_[6ce8][518c][65f6][95f4]": "注册时间",
                    "DEMO[5f]CONTRACT_[8d2d][4e70][6570][91cf]": "购买数量",
                    "DEMO[5f]CONTRACT_[5408][540c][7b7e][7ea6][65f6][95f4]": "合同签约时间",
                    "DEMO[5f]CONTRACT_[8d2d][4e70][7684][4ea7][54c1]": "购买的产品",
                    "DEMO[5f]CONTRACT_[662f][5426][5df2][7ecf][4ea4][8d27]": "是否已经交货"
                }
            },
            "dataPool": {
                "tables": {
                    "DEMO_CONTRACT": {
                        "name": "DEMO_CONTRACT",
                        "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                        "transferName": "合同事实表",
                        "tableName": "DEMO_CONTRACT",
                        "type": 1,
                        "fields": [{
                            "id": "DEMO[5f]CONTRACT_[5408][540c]ID",
                            "name": "合同ID",
                            "type": 16,
                            "transferName": "合同ID"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[5ba2][6237]ID",
                            "name": "客户ID",
                            "type": 16,
                            "transferName": "客户ID"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]",
                            "name": "合同类型",
                            "type": 16
                        }, {
                            "id": "DEMO[5f]CONTRACT_[603b][91d1][989d]",
                            "name": "总金额",
                            "type": 32
                        }, {
                            "id": "DEMO[5f]CONTRACT_[5408][540c][4ed8][6b3e][7c7b][578b]",
                            "name": "合同付款类型",
                            "type": 16,
                            "transferName": "合同付款类型"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[6ce8][518c][65f6][95f4]",
                            "name": "注册时间",
                            "type": 48,
                            "transferName": "注册时间"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[8d2d][4e70][6570][91cf]",
                            "name": "购买数量",
                            "type": 32,
                            "transferName": "购买数量"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[5408][540c][7b7e][7ea6][65f6][95f4]",
                            "name": "合同签约时间",
                            "type": 48,
                            "transferName": "合同签约时间"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[8d2d][4e70][7684][4ea7][54c1]",
                            "name": "购买的产品",
                            "type": 32,
                            "transferName": "购买的产品"
                        }, {
                            "id": "DEMO[5f]CONTRACT_[662f][5426][5df2][7ecf][4ea4][8d27]",
                            "name": "是否已经交货",
                            "type": 16,
                            "transferName": "是否已经交货"
                        }, {
                            "id": "__count_field_id__",
                            "name": "记录数",
                            "type": 64
                        }, {
                            "id": "__target_name_field_id__",
                            "name": "指标名称",
                            "type": 96
                        }]
                    }
                }
            }
        };
    });

    var tmp, tmp1, tmp2, tmp3, tmp4;
    beforeEach(function () {
        tmp = Fix.Test.stub(BI.Utils, "getPackIdByTableName");
        tmp1 = Fix.Test.stub(BI.Utils, "getTableFields4Design");
        tmp2 = Fix.Test.stub(BI.Utils, "getGroups4Design");
        tmp3 = Fix.Test.stub(BI.Utils, "getPack4Design");
        tmp4 = Fix.Test.stub(BI.Utils, "reqTablesFields4Design");
    });

    afterEach(function () {
        tmp.restore();
        tmp1.restore();
        tmp2.restore();
        tmp3.restore();
        tmp4.restore();
    });

    /**
     *   test_author_fay
     */
    it("all", function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: 32,
            widget: {
                "wId": "93e05ac1bffe9318",
                "type": 32,
                "name": "文本下拉",
                "timeStamp": 1575427531668,
                "bounds": { "left": 0, "top": 230, "width": 262.3333333333333, "height": 92 },
                "view": { "10000": ["9adb27421d096643"] },
                "sort": "asc",
                "dimensions": {
                    "9adb27421d096643": {
                        "id": "9adb27421d096643",
                        "fieldId": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]",
                        "name": "合同类型",
                        "type": 1,
                        "sort": { "type": 6, "targetFieldId": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]" },
                        "filter": {}
                    }
                },
                "useParameter": false,
                "parameterValue": [],
                "allowPassDefault": false,
                "value": null,
                "tableName": "DEMO_CONTRACT",
                "showTime": 2,
                "singleSelect": 1,
                "controlRange": { "type": 1 },
                "measures": [],
                "parameterFields": []
            }
        });

        tmp.callsArgWith(1, {
            "packId": "18d26ef06d1f4e91adaa12c80feb2daa",
            "packName": "销售DEMO",
            "fields": [{
                "id": "DEMO[5f]CONTRACT_[5408][540c]ID",
                "name": "合同ID",
                "type": 16,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "合同ID",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[5ba2][6237]ID",
                "name": "客户ID",
                "type": 16,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "客户ID",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]",
                "name": "合同类型",
                "type": 16,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "合同类型",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[603b][91d1][989d]",
                "name": "总金额",
                "type": 32,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "合同金额",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[5408][540c][4ed8][6b3e][7c7b][578b]",
                "name": "合同付款类型",
                "type": 16,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "合同付款类型",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[6ce8][518c][65f6][95f4]",
                "name": "注册时间",
                "type": 48,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "注册时间",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[8d2d][4e70][6570][91cf]",
                "name": "购买数量",
                "type": 32,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "购买数量",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[5408][540c][7b7e][7ea6][65f6][95f4]",
                "name": "合同签约时间",
                "type": 48,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "合同签约时间",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[8d2d][4e70][7684][4ea7][54c1]",
                "name": "购买的产品",
                "type": 32,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "购买的产品",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "DEMO[5f]CONTRACT_[662f][5426][5df2][7ecf][4ea4][8d27]",
                "name": "是否已经交货",
                "type": 16,
                "size": 32,
                "enable": true,
                "usable": true,
                "transferName": "是否已经交货",
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "__count_field_id__",
                "name": "记录数",
                "type": 64,
                "size": 0,
                "enable": false,
                "usable": false,
                "fieldGroupType": 0,
                "primaryKey": false
            }, {
                "id": "__target_name_field_id__",
                "name": "指标名称",
                "type": 96,
                "size": 0,
                "enable": false,
                "usable": false,
                "fieldGroupType": 0,
                "primaryKey": false
            }],
            "transferName": "合同事实表",
            "tableName": "DEMO_CONTRACT"
        });
        model.initData(BI.emptyFn);

        tmp1.callsArgWith(1, {
            "success": true,
            "code": "200",
            "message": "success",
            "data": {
                "fields": [{
                    "id": "DEMO[5f]REGION_[7701][4efd]",
                    "name": "省份",
                    "type": 16,
                    "size": 32,
                    "enable": true,
                    "usable": true,
                    "transferName": "省份",
                    "fieldGroupType": 0,
                    "primaryKey": false
                }, {
                    "id": "DEMO[5f]REGION_[6240][5c5e][529e][4e8b][5904]",
                    "name": "所属办事处",
                    "type": 16,
                    "size": 32,
                    "enable": true,
                    "usable": true,
                    "transferName": "分公司名称",
                    "fieldGroupType": 0,
                    "primaryKey": false
                }, {
                    "id": "DEMO[5f]REGION_[529e][4e8b][5904][7ecf][5ea6]",
                    "name": "办事处经度",
                    "type": 32,
                    "size": 32,
                    "enable": true,
                    "usable": true,
                    "transferName": "分公司经度",
                    "fieldGroupType": 0,
                    "primaryKey": false
                }, {
                    "id": "DEMO[5f]REGION_[529e][4e8b][5904][7eac][5ea6]",
                    "name": "办事处纬度",
                    "type": 32,
                    "size": 32,
                    "enable": true,
                    "usable": true,
                    "transferName": "分公司纬度",
                    "fieldGroupType": 0,
                    "primaryKey": false
                }, {
                    "id": "__count_field_id__",
                    "name": "记录数",
                    "type": 64,
                    "size": 0,
                    "enable": false,
                    "usable": false,
                    "fieldGroupType": 0,
                    "primaryKey": false
                }, {
                    "id": "__target_name_field_id__",
                    "name": "指标名称",
                    "type": 96,
                    "size": 0,
                    "enable": false,
                    "usable": false,
                    "fieldGroupType": 0,
                    "primaryKey": false
                }], "data": [], "pageInfo": null
            },
            "errorCode": null,
            "detailErrorMsg": null,
            "errorMsg": null
        });
        model.getFields({ name: "DEMO_REGION" });

        tmp2.callsArgWith(0, {
            "success": true,
            "code": "200",
            "message": "success",
            "data": [{
                "id": "__no_group__",
                "name": "__no_group__",
                "initTime": 1531100612398,
                "packs": [{
                    "id": "__my_analysis__b5f0c2ee-640f-4039-a4d4-918b55354898",
                    "name": "__my_analysis__",
                    "createBy": "1",
                    "timeStamp": 1531100612437,
                    "usedSpace": 0,
                    "myAnalysis": true,
                    "tables": [],
                    "editable": true,
                    "tableCount": 0
                }],
                "editable": true
            }, {
                "id": "de20c13fdcdd436987289588b232c38c",
                "name": "功能数据",
                "initTime": 1531138781428,
                "packs": [{
                    "id": "dac1c0f5b11f46fcb9eb03280a4c26c5",
                    "name": "用户访问日志",
                    "createBy": "1",
                    "timeStamp": 1534230478653,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "8975e5316ba9474db286bd20636745fb",
                    "name": "高级报表",
                    "createBy": "1",
                    "timeStamp": 1531101056741,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "8ef91440df924253856617f53c2d27b9",
                    "name": "样式数据",
                    "createBy": "1",
                    "timeStamp": 1531101065479,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "name": "销售DEMO",
                    "createBy": "1",
                    "timeStamp": 1531101074181,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }],
                "editable": true
            }, {
                "id": "318025f01f0344979325942f991f0fa2",
                "name": "行业数据",
                "initTime": 1531100845953,
                "packs": [{
                    "id": "2f9d28964edd4d19a2316c111c07c6ac",
                    "name": "银行金融",
                    "createBy": "1",
                    "timeStamp": 1531100898534,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "8f8ef0f1af2f470b8b4ba5ed356c2bfb",
                    "name": "交通运输物流行业",
                    "createBy": "1",
                    "timeStamp": 1568020943136,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "b50db23ce76041a1b0fc6beeb2735c59",
                    "name": "互联网行业",
                    "createBy": "1",
                    "timeStamp": 1531100932189,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "7de04fa13a4c4f14af9f51605fb44a88",
                    "name": "地产行业",
                    "createBy": "1",
                    "timeStamp": 1531100941573,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "d3c4d40760984547bb2e48a475393f94",
                    "name": "公共行业",
                    "createBy": "1",
                    "timeStamp": 1566617990759,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "c8c903d51454491baa6c5d6714c15ea1",
                    "name": "化工与金属",
                    "createBy": "1",
                    "timeStamp": 1531100912349,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "c9dcb29695ba4d77a71fed73ea259720",
                    "name": "教育行业",
                    "createBy": "1",
                    "timeStamp": 1567658753584,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "3b9513c2421a402ba6c78a2fda5040b5",
                    "name": "零售行业",
                    "createBy": "1",
                    "timeStamp": 1531100951719,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "f3ce11dfd7aa43b7b3d5fa9f3541e42e",
                    "name": "医药行业",
                    "createBy": "1",
                    "timeStamp": 1531100922468,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "99210b00339a48f4b5f815650e82d5e7",
                    "name": "电气电子行业",
                    "createBy": "1",
                    "timeStamp": 1569572455855,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "52c96d6960014976b655415d9dd6f149",
                    "name": "通信行业",
                    "createBy": "1",
                    "timeStamp": 1531100874431,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "31918d51c5834ad1a51ee19ba28cfc84",
                    "name": "租赁行业",
                    "createBy": "1",
                    "timeStamp": 1531100887812,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }],
                "editable": true
            }, {
                "id": "e2c2018d0b37431895aeb2f2348d9760",
                "name": "实时数据",
                "initTime": 1531100837148,
                "packs": [{
                    "id": "1838dd578e1946f7a1fc356c4328bda4",
                    "name": "零售行业（实时数据）",
                    "createBy": "1",
                    "timeStamp": 1531739505162,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "3a529185d7f84a2e99363e21320b5b5b",
                    "name": "医药行业（实时数据）",
                    "createBy": "1",
                    "timeStamp": 1535538416920,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }, {
                    "id": "9f11ac2d6f994a8bb4197b7c4eeb293a",
                    "name": "互联网行业（实时数据）",
                    "createBy": "1",
                    "timeStamp": 1535538784237,
                    "usedSpace": 0,
                    "myAnalysis": false,
                    "tables": [],
                    "editable": true,
                    "tableCount": 1
                }],
                "editable": true
            }],
            "errorCode": null,
            "detailErrorMsg": null,
            "errorMsg": null
        });
        model.packsGetter(BI.emptyFn);

        tmp3.callsArgWith(1, {
            "success": true, "code": "200", "message": "success", "data": {
                "name": "销售DEMO",
                "tables": [{
                    "name": "DEMO_CAPITAL_RETURN",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "合同回款事实表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_CAPITAL_RETURN",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "DEMO_PRODUCT",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "产品名称维度",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_PRODUCT",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "DEMO_CONTRACT",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "合同事实表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_CONTRACT",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "DEMO_SALE_ACTIVITY",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "销售事实表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_SALE_ACTIVITY",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "DEMO_HR_SALESMAN",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "销售员维度表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_HR_SALESMAN",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "DEMO_CUSTOMER",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "客户维度表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_CUSTOMER",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "分析表",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": [],
                    "transferName": "KPI指标项",
                    "usedSpace": 0,
                    "createBy": "b5f0c2ee-640f-4039-a4d4-918b55354898",
                    "editable": false,
                    "selected": 0,
                    "type": 4,
                    "tableName": null,
                    "allFieldIds": ["分析表_[7701][4efd]", "分析表_[5408][540c][7b7e][7ea6][65f6][95f4]", "分析表_[4ed8][6b3e][91d1][989d]", "分析表_[5408][540c][91d1][989d]", "分析表_[603b][91d1][989d]", "分析表_[4ea7][54c1][540d][79f0]", "分析表_[5206][516c][53f8][540d][79f0]", "分析表_[8d2d][4e70][6570][91cf]", "分析表_[56de][6b3e][91d1][989d]"],
                    "inheritPermissionAndRelation": false,
                    "validStatus": "VALID",
                    "initTime": 0,
                    "fieldsMap": {
                        "分析表_[7701][4efd]": "省份",
                        "分析表_[5408][540c][7b7e][7ea6][65f6][95f4]": "合同签约时间",
                        "分析表_[4ed8][6b3e][91d1][989d]": "回款金额",
                        "分析表_[5408][540c][91d1][989d]": "合同金额",
                        "分析表_[603b][91d1][989d]": "合同金额",
                        "分析表_[4ea7][54c1][540d][79f0]": "产品名称",
                        "分析表_[5206][516c][53f8][540d][79f0]": "分公司名称",
                        "分析表_[8d2d][4e70][6570][91cf]": "购买数量",
                        "分析表_[56de][6b3e][91d1][989d]": "回款金额"
                    },
                    "extractDataSetting": 2,
                    "extractData": true,
                    "dataAnalysis": false,
                    "fields": null,
                    "invalidOperators": null,
                    "engineType": 2,
                    "previewCalLimit": 1
                }, {
                    "name": "DEMO_REGION",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": null,
                    "transferName": "分公司维度表",
                    "usedSpace": 0,
                    "createBy": null,
                    "editable": false,
                    "selected": 0,
                    "memorize": false,
                    "tableName": "DEMO_REGION",
                    "connectionName": "BI Demo",
                    "type": 1,
                    "fields": null,
                    "initTime": 0,
                    "engineType": 2
                }, {
                    "name": "地区数据分析",
                    "pack": "18d26ef06d1f4e91adaa12c80feb2daa",
                    "operators": [],
                    "transferName": "地区数据分析",
                    "usedSpace": 0,
                    "createBy": "b5f0c2ee-640f-4039-a4d4-918b55354898",
                    "editable": false,
                    "selected": 0,
                    "type": 4,
                    "tableName": null,
                    "allFieldIds": ["地区数据分析_[56fd][5bb6]", "地区数据分析_[603b][91d1][989d]", "地区数据分析_[5ba2][6237][540d][79f0]", "地区数据分析_[4ed8][6b3e][91d1][989d]", "地区数据分析_[57ce][5e02]", "地区数据分析_[5408][540c][7b7e][7ea6][65f6][95f4]", "地区数据分析_[7701][4efd]"],
                    "inheritPermissionAndRelation": false,
                    "validStatus": "VALID",
                    "initTime": 0,
                    "fieldsMap": {
                        "地区数据分析_[56fd][5bb6]": "国家",
                        "地区数据分析_[603b][91d1][989d]": "合同金额",
                        "地区数据分析_[5ba2][6237][540d][79f0]": "客户名称",
                        "地区数据分析_[4ed8][6b3e][91d1][989d]": "回款金额",
                        "地区数据分析_[57ce][5e02]": "城市",
                        "地区数据分析_[5408][540c][7b7e][7ea6][65f6][95f4]": "合同签约时间",
                        "地区数据分析_[7701][4efd]": "省份"
                    },
                    "extractDataSetting": 2,
                    "extractData": true,
                    "dataAnalysis": false,
                    "fields": null,
                    "invalidOperators": null,
                    "engineType": 2,
                    "previewCalLimit": 1
                }],
                "unavailableTables": []
            }, "errorCode": null, "detailErrorMsg": null, "errorMsg": null
        });
        model.tablesGetter("", BI.emptyFn);

        tmp4.callsArgWith(1, { data: {} });
        model.fieldsGetter("", [], BI.emptyFn);

        expect(model.model.viewRegion).to.eql(["9adb27421d096643"]);
        expect(model.model.dimensionIds).to.eql(["9adb27421d096643"]);
        expect(model.model.showType).to.eql("FIELDS");
        expect(model.model.showingTableName).to.eql("分公司维度表");
        expect(model.model.showParameterFieldsOption).to.eql(false);
        expect(model.model.showParameterFieldsRegion).to.eql(false);
        expect(model.model.triggerBtnIconCls).to.eql("common-pull-down-font");
        expect(model.model.selectedTable).to.eql("DEMO_CONTRACT");
        expect(model.model.paramAvailable).to.eql(true);
        expect(model.model.chosenFieldIds).to.eql(["DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]"]);
        expect(model.model.chooseType).to.eql(1);
        expect(model.model.allowMultiTable).to.eql(true);
        expect(model.model.paramItems).to.eql([]);
        expect(model.model.breadCrumbs).to.eql([{
            "$testId": "bi-components-select-control-pane-bread-crumbs-group",
            "cls": "bi-high-light bread-crumbs-item",
            "text": "数据列表",
            "textAlign": "left",
            "textHeight": 18,
            "title": "数据列表",
            "type": "bi.text_button",
            "value": 1
        }, {
            "text": "/",
            "textAlign": "left",
            "textHeight": 18,
            "type": "bi.label"
        }, {
            "$testId": "bi-components-select-control-pane-bread-crumbs-pack",
            "cls": "bi-high-light bread-crumbs-item",
            "text": "销售DEMO",
            "textAlign": "left",
            "textHeight": 18,
            "title": "销售DEMO",
            "type": "bi.text_button",
            "value": 2
        }, {
            "text": "/",
            "textAlign": "left",
            "textHeight": 18,
            "type": "bi.label"
        }, {
            "$testId": "bi-components-select-control-pane-bread-crumbs-table",
            "cls": "bread-crumbs-item",
            "text": "分公司维度表",
            "textAlign": "left",
            "textHeight": 18,
            "title": "分公司维度表",
            "type": "bi.label"
        }]);
        expect(model.model.fieldItems).to.eql([{
            "$point": "design_control_pane_field_item",
            "$testId": "bi-components-select-control-pane-field-item",
            "cls": "string-field-font bi-list-item-active",
            "disabled": false,
            "keyword": "",
            "text": "分公司名称",
            "textLgap": 5,
            "title": "分公司名称",
            "type": "bi.components.select.control_pane.field_item",
            "value": "DEMO[5f]REGION_[6240][5c5e][529e][4e8b][5904]",
            "warningTitle": "该字段已经添加到该过滤组件",
            "pId": -1,
            "id": "DEMO[5f]REGION_[6240][5c5e][529e][4e8b][5904]"
        }, {
            "$point": "design_control_pane_field_item",
            "$testId": "bi-components-select-control-pane-field-item",
            "cls": "string-field-font bi-list-item-active",
            "disabled": false,
            "keyword": "",
            "text": "省份",
            "textLgap": 5,
            "title": "省份",
            "type": "bi.components.select.control_pane.field_item",
            "value": "DEMO[5f]REGION_[7701][4efd]",
            "warningTitle": "该字段已经添加到该过滤组件",
            "pId": -1,
            "id": "DEMO[5f]REGION_[7701][4efd]"
        }]);
        expect(model.model.emptyTipText).to.eql("搜索结果为空");
        expect(model.model.fieldsMap).to.eql({
            "DEMO[5f]REGION_[529e][4e8b][5904][7eac][5ea6]": {
                "enable": true,
                "fieldGroupType": 0,
                "id": "DEMO[5f]REGION_[529e][4e8b][5904][7eac][5ea6]",
                "name": "办事处纬度",
                "primaryKey": false,
                "size": 32,
                "transferName": "分公司纬度",
                "type": 32,
                "usable": true
            },
            "DEMO[5f]REGION_[529e][4e8b][5904][7ecf][5ea6]": {
                "enable": true,
                "fieldGroupType": 0,
                "id": "DEMO[5f]REGION_[529e][4e8b][5904][7ecf][5ea6]",
                "name": "办事处经度",
                "primaryKey": false,
                "size": 32,
                "transferName": "分公司经度",
                "type": 32,
                "usable": true
            },
            "DEMO[5f]REGION_[6240][5c5e][529e][4e8b][5904]": {
                "enable": true,
                "fieldGroupType": 0,
                "id": "DEMO[5f]REGION_[6240][5c5e][529e][4e8b][5904]",
                "name": "所属办事处",
                "primaryKey": false,
                "size": 32,
                "transferName": "分公司名称",
                "type": 16,
                "usable": true
            },
            "DEMO[5f]REGION_[7701][4efd]": {
                "enable": true,
                "fieldGroupType": 0,
                "id": "DEMO[5f]REGION_[7701][4efd]",
                "name": "省份",
                "primaryKey": false,
                "size": 32,
                "transferName": "省份",
                "type": 16,
                "usable": true
            }
        });
        expect(model.model.selectedPack).to.eql({
            "id": "18d26ef06d1f4e91adaa12c80feb2daa",
            "name": "销售DEMO"
        });


        model.setSelectedPack(null);
        model.setKeyword("ht");
        model.resetShowType();
        model.addToRegion([{
            "id": "DEMO[5f]CONTRACT_[5ba2][6237]ID",
            "name": "客户ID",
            "type": 16,
            "transferName": "客户ID"
        }], 1);
        model.setShowPreviewPopover();
        model.setWidgetValue(null);
        expect(model.model.dimensionIds.length).to.eql(2);

        model.setView(["67bb5abef7b3c64a", "9adb27421d096643"]);
        model.resetSelectFieldState();
        model.removeAllDimensions();
        model.setUseParameterSetting({ "useParameter": true, "parameterValue": [] });
        model.setParameterRegionOpen();
        expect(model.model.showParameterFieldsRegion).to.eql(false);
        model.addToParameterFields([{
            "id": "DEMO[5f]CONTRACT_[5ba2][6237]ID",
            "name": "客户ID",
            "type": 16,
            "transferName": "客户ID"
        }]);
        expect(model.model.showParameterFieldsOption).to.eql(false);

        model.clearParameterFields();
        expect(model.model.parameterFields).to.eql([]);
        model.showDropPlaceholder(true);
        expect(model.model.dropPlaceholderVisible).to.eql(true);
    });
});
