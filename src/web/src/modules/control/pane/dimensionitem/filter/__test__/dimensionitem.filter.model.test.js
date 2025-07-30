describe("dimensionitem.model", function () {
    /**
     *   test_author_fay
     */
    it('all', function () {
        var model = BI.Models.getModel("bi.model.design.widget.control.dimension.filter", {
            filter: {
                "filterType": 35,
                "filterValue": [
                    {
                        "targetId": "e1077d5f7ed63ca4",
                        "filterType": 1,
                        "filterValue": {
                            "type": 1,
                            "value": [
                                "上午"
                            ],
                            "assist": [
                                "下午"
                            ]
                        }
                    },
                    {
                        "targetId": "e1077d5f7ed63ca4",
                        "filterType": 1,
                        "filterValue": {
                            "type": 1,
                            "value": [
                                "下午"
                            ],
                            "assist": [
                                "上午"
                            ]
                        }
                    }
                ],
                "id": "e4849207db0a8db1"
            },
            dId: "e1077d5f7ed63ca4"
        });

        model.initFilter(function () {});
        model.setFilter({"filterType":35,"filterValue":[{"targetId":"e1077d5f7ed63ca4","filterType":1,"filterValue":{"type":1,"value":["上午"],"assist":["下午"]}},{"targetId":"e1077d5f7ed63ca4","filterType":1,"filterValue":{"type":1,"value":["下午","上午"],"assist":[]}}],"id":"e4849207db0a8db1"});
        expect(model.model.conditions.length).to.equal(1);
        expect(model.getFilterValue()).to.deep.equal({"filterType":35,"filterValue":[{"targetId":"e1077d5f7ed63ca4","filterType":1,"filterValue":{"type":1,"value":["上午"],"assist":["下午"]}},{"targetId":"e1077d5f7ed63ca4","filterType":1,"filterValue":{"type":1,"value":["下午","上午"],"assist":[]}}],"id":"e4849207db0a8db1"});

    });
});