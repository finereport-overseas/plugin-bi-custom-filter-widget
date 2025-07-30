/**
 * author: young
 * createdDate: 2018/11/1
 * description:
 */
!(function () {
    BI.e2e("bi-component-select-control-pane-dimension-item-custom-sort-popover", function (type, ob) {
        ob.$save = function () {
            ob.fireEvent(BI.Popover.EVENT_CONFIRM);
        };
    });
})();