import test from 'node:test';
import assert from 'node:assert/strict';
import { markOffRefusal } from '../shared/markOffKeep.js';

const part = (extra) => ({ id: 'c1', description: 'Part one', quantity: 1, unitCost: 100, taxPercent: 14, source: 'PROCUREMENT', status: 'ORDERED', noRfpNeeded: true, ...extra });
const items = (p) => [{ id: 'i1', components: [p] }];
const order = { id: 'o1', internalOrderNumber: 'ORD-1', status: 'WAITING_SUPPLIERS', items: items(part()) };

test('the same parts sent back pass', () => assert.equal(markOffRefusal(order, items(part())), null));
test('turning the mark off is refused', () => {
    const r = markOffRefusal(order, items(part({ noRfpNeeded: false })));
    assert.ok(r && r.error && r.errorAr);
});
