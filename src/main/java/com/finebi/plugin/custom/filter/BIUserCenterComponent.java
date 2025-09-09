package com.finebi.plugin.custom.filter;

import com.fr.web.struct.Component;
import com.fr.web.struct.category.ScriptPath;
import com.fr.web.struct.category.StylePath;

public class BIUserCenterComponent extends Component {

    public static final BIUserCenterComponent KEY = new BIUserCenterComponent();

    private BIUserCenterComponent() {

    }

    @Override
    public ScriptPath script() {
        return ScriptPath.build("com/finebi/plugin/web/js/plugin.js");
    }

    @Override
    public StylePath style() {
        return StylePath.build("com/finebi/plugin/web/css/plugin.css");
    }
}