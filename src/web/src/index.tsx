import { ControlStringSingle } from './modules/filterWidget/control.string.single';
import { ControlNumber } from './modules/numberFilterWidget/number.filter';
import { ControlDateInterval } from './modules/timeFilterWidget/time.filter';
function render() {
    console.log('install custom filter widget', ControlStringSingle.xType, ControlNumber.xType, ControlDateInterval.xType);
}
render();

