package com.finebi.plugin.custom.filter;

import com.finebi.common.context.OperationContext;
import com.finebi.foundation.constant.BICommonConstants;
import com.finebi.provider.api.widget.AbstractCustomFilterWidgetProvider;
import com.fr.web.struct.AssembleComponent;

public class CustomFilterWidgetProvider extends AbstractCustomFilterWidgetProvider {
    /**
     * 自定义图表名称
     */
    @Override
    public String getName() {
        return "自定义过滤组件demo";
    }

    /**
     * 自定义过滤组件类型
     */
    @Override
    public String getType() {
        // 这里，我们使用customfilterstring代表自定义文本过滤组件，使用customfilterdate代表自定义过滤日期。
        return "bi.custom.string_control.single.customfilterstring";
    }

    /**
     * 自定义图表 icon
     */
    @Override
    public String getIcon() {
        return "http://webapi.amap.com/theme/v1.3/mapinfo_05.png";
    }

    /**
     * 自定义选项 xtype
     */
    @Override
    public String getCustomTool() {
        return "bi.plugin.testwidget";
    }

    /**
     * 自定义组件预览 dom，注入依赖文件和挂载节点，可以获取 context
     *
     * @param context 上下文
     */
    @Override
    public String getPreviewPageHTML(OperationContext context) {
        return "<link rel=\"stylesheet\" type=\"text/css\" href=\"https://fanruan.design/fineui/2.0/fineui.min.css\" />" +
                "<script src=\"https://fanruan.design/fineui/2.0/fineui.min.js\"></script>" +
                "<div>context: </div>" + context.getSystemInfo() + context.getUserInfo() +
                "<div id=\"container\">这是预览</div>";
    }

    /**
     * 自定义组件编辑 dom，不写默认取预览
     *
     * @param context 上下文
     */
    @Override
    public String getEditPageHTML(OperationContext context) {
        return "<link rel=\"stylesheet\" type=\"text/css\" href=\"https://fanruan.design/fineui/2.0/fineui.min.css\" />" +
                "<script src=\"https://fanruan.design/fineui/2.0/fineui.min.js\"></script>" +
                "<div>context: </div>" + context.getSystemInfo().getServletURL() + context.getUserInfo().getDisplayName() +
                "<div id=\"container\">这是编辑</div>";
    }

    /**
     * 自定义图表渲染 js、css 注入
     *
     * @param context 上下文
     */
    @Override
    public AssembleComponent previewClient(OperationContext context) {
        return WidgetComponent.KEY;
    }

    @Override
    public int getFilterFieldType() {
        return BICommonConstants.COLUMN.STRING;
    }
}
