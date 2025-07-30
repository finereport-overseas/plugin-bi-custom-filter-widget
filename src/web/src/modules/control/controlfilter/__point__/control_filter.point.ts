import { saveAnalysisOperator } from '@point';
import { point } from '@webui/core';

point('bi.model.control.filter', 'changeTitle', function (this: any, v: any) {
    const id = 'E07129';
    const name = v.name
        .replaceAll(BICst.REGULAR_STRING.HTML_ONLY_STYLE_TAG, '')
        .replaceAll(BICst.REGULAR_STRING.HTML_TAG_NO_PBR, '')
        .split('$');
    const param = {
        E07129_6: this.model.nameStyleType,
        E07129_11: name.length,
    };
    saveAnalysisOperator({
        id,
        target: this.model.wId,
        describe: {
            param,
        },
    });
});

point('bi.model.control.filter', 'addToRegion', function (this: any, fields: any, _index: any, isDimRegion: any) {
    const id = 'E08432';
    const param = {} as any;
    switch (fields[0].type) {
        case BICst.COLUMN.DATE:
            param.E08432_1 = 1;
            break;
        case BICst.COLUMN.NUMBER:
            param.E08432_1 = 2;
            break;
        case BICst.COLUMN.STRING:
        default:
            param.E08432_1 = 3;
            break;
    }
    param.E08432_3 = isDimRegion ? 1 : 2;
    saveAnalysisOperator({
        id,
        target: this.model.wId,
        describe: {
            param,
        },
    });
});
