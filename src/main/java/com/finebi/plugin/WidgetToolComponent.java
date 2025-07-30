package com.finebi.plugin;

import com.fr.plugin.transform.FunctionRecorder;
import com.fr.web.struct.Component;
import com.fr.web.struct.AssembleComponent;
import com.fr.web.struct.category.ScriptPath;
import com.fr.web.struct.browser.RequestClient;
import com.fr.web.struct.category.ParserType;
import com.fr.web.struct.category.StylePath;
import com.fr.web.struct.Atom;

@FunctionRecorder
public class WidgetToolComponent extends AssembleComponent {

    public static final WidgetToolComponent KEY = new WidgetToolComponent();

    private WidgetToolComponent() {

    }

    public Atom[] refer() {
        return new Atom[]{};
    }

    @Override
    public ScriptPath script(RequestClient req) {
        return ScriptPath.build("/com/finebi/plugin/web/js/plugin.js");
    }

    @Override
    public StylePath style(RequestClient req) {
        return StylePath.build("/com/finebi/plugin/web/css/plugin.css", ParserType.DYNAMIC);
    }

}