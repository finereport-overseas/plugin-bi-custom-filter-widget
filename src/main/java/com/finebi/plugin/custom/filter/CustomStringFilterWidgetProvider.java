package com.finebi.plugin.custom.filter;

import com.finebi.common.context.OperationContext;
import com.finebi.foundation.constant.BICommonConstants;
import com.finebi.provider.api.widget.AbstractCustomFilterWidgetProvider;
import com.fr.web.struct.AssembleComponent;

public class CustomStringFilterWidgetProvider extends AbstractCustomFilterWidgetProvider {
    /**
     * The name of the custom filter widget
     */
    @Override
    public String getName() {
        return "custom_string_filter_widget";
    }

    /**
     * xType of the custom filter widget used in the frontend
     * For example:
     * For custom text filter widget: bi.custom.string_control.single.customfilterstring
     * For custom date range filter widget: bi.customfilterwidget.date_interval_control
     * For custom number filter widget: bi.customfilterwidget.number_control
     */
    @Override
    public String getType() {
        return "bi.custom.string_control.single.customfilterstring";
    }

    /**
     * Server address of the Icon
     */
    @Override
    public String getIcon() {
        return "http://webapi.amap.com/theme/v1.3/mapinfo_05.png";
    }

    /**
     * Custom options (can be empty)
     */
    @Override
    public String getCustomTool() {
        return "bi.plugin.testwidget";
    }

    /**
     * Can be empty
     */
    @Override
    public String getPreviewPageHTML(OperationContext context) {
        return "<link rel=\"stylesheet\" type=\"text/css\" href=\"https://fanruan.design/fineui/2.0/fineui.min.css\" />" +
                "<script src=\"https://fanruan.design/fineui/2.0/fineui.min.js\"></script>" +
                "<div>context: </div>" + context.getSystemInfo() + context.getUserInfo() +
                "<div id=\"container\">这是预览</div>";
    }

    /**
     * Can be empty
     */
    @Override
    public String getEditPageHTML(OperationContext context) {
        return "<link rel=\"stylesheet\" type=\"text/css\" href=\"https://fanruan.design/fineui/2.0/fineui.min.css\" />" +
                "<script src=\"https://fanruan.design/fineui/2.0/fineui.min.js\"></script>" +
                "<div>context: </div>" + context.getSystemInfo().getServletURL() + context.getUserInfo().getDisplayName() +
                "<div id=\"container\">这是编辑</div>";
    }

    @Override
    public AssembleComponent previewClient(OperationContext context) {
        return WidgetComponent.KEY;
    }

    /**
     * The type of field that the filter widget applies to
     * For custom text filter widget, use BICommonConstants.COLUMN.STRING
     * For custom date range filter widget, use BICommonConstants.COLUMN.DATE
     * For custom number filter widget, use BICommonConstants.COLUMN.NUMBER
     */
    @Override
    public int getFilterFieldType() {
        return BICommonConstants.COLUMN.NUMBER;
    }
}
