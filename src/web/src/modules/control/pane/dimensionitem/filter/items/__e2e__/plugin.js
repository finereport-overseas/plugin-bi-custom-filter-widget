!(function () {
    BI.e2e("bi-design-control-select-dimension-data-combo", function (type, ob) {

        ob.$set = function (obj) {
            ob.setValue(obj);
            ob.fireEvent("EVENT_CONFIRM");
        };

        ob.$get = function () {
            return ob.getValue();
        };
    });
})();
