!(function () {
    BI.e2eUtils.addDescription({
        "bi-design-control-select-dimension-data-combo": {
            functions: {
                $set: {
                    description: "属于不属于条件下设置多选下拉选中值",
                    params: [{
                        "文本选中值(JSON对象)": {
                            type: "1: 非全选, 2:全选",
                            value: "非全选下为选中的值, 全选下为不勾选的值(数组)"
                        }
                    }],
                    sample: "{type: 1, value: ['值1', '值2']}"
                },
                $get: {
                    description: "获得复选下拉选择值"
                }
            }
        }
    });
})();
