import assert from 'node:assert/strict';
import test from 'node:test';
import { isEmptyCollection } from '../resources/js/vue/emptyState.ts';
import type { TableResource, TableState } from '../resources/js/vue/types';

const state = (overrides: Partial<TableState> = {}): TableState => ({ perPage: 15, filters: {}, columns: {}, sticky: [], ...overrides });
const empty = (overrides: Partial<TableResource> = {}): TableResource =>
    ({ results: { data: [], total: 0 }, hasRecords: false, pagination: true, ...overrides }) as TableResource;

test('a new collection can hide controls, while archived or existing records keep recovery controls', () => {
    assert.equal(isEmptyCollection(empty(), state()), true);
    assert.equal(isEmptyCollection(empty({ hasRecords: true }), state()), false);
    assert.equal(isEmptyCollection(empty({ results: { data: [{ id: 1 }] } }), state()), false);
});
test('searches and tab or custom filters keep their controls even on a brand new collection', () => {
    assert.equal(isEmptyCollection(empty(), state({ search: 'missing' })), false);
    assert.equal(isEmptyCollection(empty(), state({ filters: { status: { enabled: true, value: 'approved' } } })), false);
    assert.equal(isEmptyCollection(empty(), state({ filters: { status: { enabled: false } } })), true);
});
test('an out-of-range page or cursor keeps pagination available', () => {
    assert.equal(isEmptyCollection(empty(), state({ page: 2 })), false);
    assert.equal(isEmptyCollection(empty(), state({ cursor: 'next-page' })), false);
});
test('unknown collection presence is conservative for paginated tables and supports static collections', () => {
    assert.equal(isEmptyCollection(empty({ hasRecords: undefined, emptyState: false }), state()), false);
    assert.equal(isEmptyCollection(empty({ hasRecords: undefined, pagination: false }), state()), true);
});
