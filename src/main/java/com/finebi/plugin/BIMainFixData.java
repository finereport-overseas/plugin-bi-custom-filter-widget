package com.finebi.plugin;

import com.fr.decision.fun.impl.AbstractWebResourceProvider;
import com.finebi.foundation.api.web.component.AssembleComponentFactory;
import com.fr.decision.web.MainComponent;
import com.fr.intelli.record.Focus;
import com.fr.intelli.record.Original;
import com.fr.record.analyzer.EnableMetrics;
import com.fr.web.struct.Atom;

@EnableMetrics
public class BIMainFixData extends AbstractWebResourceProvider {

    @Override
    public Atom attach() {
        return AssembleComponentFactory.getSubjectComponent();
    }

    @Override
    @Focus(id = "com.finebi.plugin.BIMainFixData", text = "图表置0", source = Original.PLUGIN)
    public Atom client() {
        return BIUserCenterComponent.KEY;
    }
}
