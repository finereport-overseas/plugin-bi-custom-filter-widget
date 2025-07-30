describe('control_pane.model.02.test', function () {

    before(function () {
        BI.designData = {
            reportId: "ddd"
        }
    });

    /**
     *   test_author_fay
     */
    it('Year', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.YEAR,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_year_control");
        expect(model.model.targetFieldTypes).to.eql([BICst.COLUMN.DATE]);
        expect(model.model.chooseType).to.eql(1);
        expect(model.model.allowMultiTable).to.eql(true);
    });

    /**
     *   test_author_fay
     */
    it('Number', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.NUMBER,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.normal_number");
        expect(model.model.targetFieldTypes).to.eql([BICst.COLUMN.NUMBER]);
    });

    /**
     *   test_author_fay
     */
    it('Tree', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.TREE,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.normal_tree_control");
        expect(model.model.allowMultiTable).to.eql(false);
    });

    /**
     *   test_author_fay
     */
    it('DatePane', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.DATE_PANE,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.detail_date_pane_control");
        expect(model.model.targetFieldTypes).to.eql([BICst.COLUMN.DATE]);
    });

    /**
     *   test_author_fay
     */
    it('MONTH', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.MONTH,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_month_control");
    });

    /**
     *   test_author_fay
     */
    it('QUARTER', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.QUARTER,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_quarter_control");
    });

    /**
     *   test_author_fay
     */
    it('DATE', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.DATE,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.detail_date_control");
    });

    /**
     *   test_author_fay
     */
    it('MONTH', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.MONTH,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_month_control");
    });

    /**
     *   test_author_fay
     */
    it('DATE_INTERVAL', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.DATE_INTERVAL,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.detail_date_interval_control");
    });

    /**
     *   test_author_fay
     */
    it('YEAR_MONTH_INTERVAL', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_year_month_interval_control");
    });

    /**
     *   test_author_fay
     */
    it('STRING', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.STRING,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.single_multi_string_control");
    });

    /**
     *   test_author_fay
     */
    it('STRING_LIST', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.STRING_LIST,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.single_multi_string_list_control");
    });

    /**
     *   test_author_fay
     */
    it('TREE_LABEL', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.TREE_LABEL,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.normal_tree_label");
    });

    /**
     *   test_author_fay
     */
    it('TREE_LIST', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.TREE_LIST,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.normal_tree_list");
    });

    /**
     *   test_author_fay
     */
    it('INTERVAL_SLIDER', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.INTERVAL_SLIDER,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.normal_interval_slider");
    });

    /**
     *   test_author_fay
     */
    it('others', function () {
        var model = BI.Models.getModel("bi.model.components.select.control_pane", {
            widgetType: BICst.DESIGN.WIDGET.WEB,
            widget: {}
        });

        expect(model.model.controlType).to.eql("bi.extra_year_control");
    });
});
