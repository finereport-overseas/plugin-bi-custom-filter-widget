package com.finebi.plugin.custom.filter;

import com.finebi.foundation.api.web.component.AssembleComponentFactory;
import com.fr.decision.fun.impl.AbstractWebResourceProvider;
import com.fr.record.analyzer.EnableMetrics;
import com.fr.web.struct.Atom;
import com.fr.intelli.record.Original;
import com.fr.intelli.record.Focus;

@EnableMetrics
public class WidgetToolSubject extends AbstractWebResourceProvider {

    @Override
    public Atom attach() {
        return AssembleComponentFactory.getSubjectComponent();
    }

    @Override
    @Focus(id = "com.finebi.plugin.custom.filter.WidgetToolSubject", text = "custom-filter-widget", source = Original.PLUGIN)
    public Atom client() {
        return WidgetToolComponent.KEY;
    }
}