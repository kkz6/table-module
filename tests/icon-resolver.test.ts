import { Circle, CircleCheck, RotateCcw, Trash2 } from 'lucide-react';
import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveIcon, setIconResolver } from '../resources/js/iconResolver.ts';

test('table icons preserve aliases, component inputs and the fallback', () => {
    assert.equal(resolveIcon('rotate-ccw'), RotateCcw);
    assert.equal(resolveIcon('RotateCcw'), RotateCcw);
    assert.equal(resolveIcon('trash_2'), Trash2);
    assert.equal(resolveIcon(CircleCheck), CircleCheck);
    assert.equal(resolveIcon('missing'), Circle);
});

test('custom icons take precedence and can delegate to the registry', () => {
    setIconResolver((name, context) => (name === 'custom' && context === 'invoice' ? CircleCheck : null));
    try {
        assert.equal(resolveIcon('custom', 'invoice'), CircleCheck);
        assert.equal(resolveIcon('trash-2'), Trash2);
    } finally {
        setIconResolver(null);
    }
});
