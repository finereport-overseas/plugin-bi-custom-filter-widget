/**
 * @author windy
 * @version 5.1.2
 * Created by windy on 2019/11/11
 */

describe("design.dimension.control.string test", function() {

    /**
     * test_author_windy
     */
    it("E021135", function (done) {
        Fix.Test.pointTestHelper({
            id: "E021135",
            type: "bi.model.design.control.dimension.filter.string",
            options: {
                filterType: BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE,
                filterValue: {
                    type: 1,
                    value: []
                }
            },
            action: function (store) {
                store.setFilterType(BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE);
            }
        }, function (data) {
            expect(data).to.deep.equal({
                id: "E021135",
                describe: {
                    param: {
                        E021135_1: 1
                    }
                }
            });

            done();
        });
    });

    /**
     * test_author_windy
     */
    it("E021137", function (done) {
        Fix.Test.pointTestHelper({
            id: "E021137",
            type: "bi.model.design.control.dimension.filter.string",
            options: {
                filterType: BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE,
                filterValue: {
                    type: 1,
                    value: []
                }
            },
            action: function (store) {
                store.setFilterValue({
                    type: 1,
                    value: ["a"]
                });
            }
        }, function (data) {
            expect(data).to.deep.equal({
                id: "E021137",
                describe: {
                    param: {
                        E021137_1: 1,
                        E021137_2: 2
                    }
                }
            });

            done();
        });
    });
});