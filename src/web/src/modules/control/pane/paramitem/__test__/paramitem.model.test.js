/*
 * @Author: Zhenfei.Li
 * @Date: 2019-11-27 16:34:47
 * @Maintainers: Zhenfei.Li
 * @LastEditTime: 2019-11-27 16:43:42
 * @Description: file content
 */
describe("paramitem.model.test", function () {
    before(function () {
        BI.pool.dataPool.tables = {"DEMO_CONTRACT":{"name":"DEMO_CONTRACT","pack":"18d26ef06d1f4e91adaa12c80feb2daa","operators":null,"transferName":"合同事实表","usedSpace":0,"createBy":null,"editable":false,"selected":0,"memorize":false,"tableName":"DEMO_CONTRACT","connectionName":"BI Demo","type":1,"fields":[{"id":"DEMO[5f]CONTRACT_[5408][540c]ID","name":"合同ID","type":16,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[5ba2][6237]ID","name":"客户ID","type":16,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[5408][540c][7c7b][578b]","name":"合同类型","type":16,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[603b][91d1][989d]","name":"总金额","type":32,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[5408][540c][4ed8][6b3e][7c7b][578b]","name":"合同付款类型","type":16,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[6ce8][518c][65f6][95f4]","name":"注册时间","type":48,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[8d2d][4e70][6570][91cf]","name":"购买数量","type":32,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[5408][540c][7b7e][7ea6][65f6][95f4]","name":"合同签约时间","type":48,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[8d2d][4e70][7684][4ea7][54c1]","name":"购买的产品","type":32,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"DEMO[5f]CONTRACT_[662f][5426][5df2][7ecf][4ea4][8d27]","name":"是否已经交货","type":16,"size":32,"enable":true,"usable":true,"transferName":null,"fieldGroupType":0,"primaryKey":false},{"id":"__count_field_id__","name":"记录数","type":64,"size":0,"enable":false,"usable":false,"fieldGroupType":0,"primaryKey":false,"transferName":null},{"id":"__target_name_field_id__","name":"指标名称","type":96,"size":0,"enable":false,"usable":false,"fieldGroupType":0,"primaryKey":false,"transferName":null}],"initTime":0,"engineType":2}};
    });
    /**
     *  test_author_Zhenfei.Li
     **/
    it("state & computed & actions", function () {
        Fix.Test.makeContext({
            parameterFields: [{"fieldId":"DEMO[5f]CONTRACT_[5408][540c]ID"}]
        }, function () {
            var store = BI.Models.getModel("bi.model.component.select.control_pane.param_item", {"fieldId":"DEMO[5f]CONTRACT_[5408][540c]ID"});
            expect(store.model.displayName).to.eql("合同ID");
            expect(store.model.nameValid).to.eql(true);
            expect(store.model.nameMarkCls).to.eql("");
            expect(store.model.nameTipType).to.eql("success");
            
            store.deleteParamField();
            expect(store.model.parameterFields).to.eql([]);
        });
    });
});