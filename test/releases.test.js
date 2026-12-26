import test from 'node:test';
import assert from 'node:assert/strict';
import { toRow } from '../src/releases.js';

test('takes the first bullet of the notes', () => {
  const row = toRow({ tag_name: 'v1.2.0', published_at: '2026-12-01T10:00:00Z', body: "## What's changed\n\n- Faster start\n- Fixes" });
  assert.deepEqual(row, { version: 'v1.2.0', date: '2026-12-01T10:00:00Z', note: 'Faster start' });
});

test('says so when a release has no notes', () => {
  assert.equal(toRow({ tag_name: 'v1.0.0', published_at: '2026-11-01T10:00:00Z', body: null }).note, 'No notes');
});
