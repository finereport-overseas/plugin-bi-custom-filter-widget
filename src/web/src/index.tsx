import { ControlFilter } from './modules/control/controlfilter/control.filter';
import { WidgetPreview } from './modules/widgetPreview/widgetPreview';
import { ControlStringSingle } from './modules/filterWidget/control.string.single';
// 这里的核心目标是注册过滤组件选择时的组件和过滤组件预览时的组件
function render() {
    console.log("hello world1111");
    //console.log('注册自定义过滤组件', ControlFilter, WidgetPreview, ControlStringSingle);
}
render();

