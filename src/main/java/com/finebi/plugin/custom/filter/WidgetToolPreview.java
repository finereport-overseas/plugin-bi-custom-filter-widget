package com.finebi.plugin.custom.filter;

import com.fr.decision.fun.impl.AbstractWebResourceProvider;
import com.fr.decision.web.MainComponent;
import com.fr.intelli.record.Focus;
import com.fr.intelli.record.Original;
import com.fr.record.analyzer.EnableMetrics;
import com.fr.web.struct.Atom;

@EnableMetrics
public class WidgetToolPreview extends AbstractWebResourceProvider {

    @Override
    public Atom attach() {
        return MainComponent.KEY;
    }

    @Override
    @Focus(id = "com.finebi.plugin.custom.filter.WidgetToolSubject", text = "custom-filter-widget", source = Original.PLUGIN)
    public Atom client() {
        return WidgetToolComponent.KEY;
    }
}