import test from 'node:test';
import assert from 'node:assert/strict';
import { isJsonObject } from '../src/utils/jsonBody.ts';

test('accepts ordinary JSON objects', () => {
  assert.equal(isJsonObject({ message: 'Habari' }), true);
  assert.equal(isJsonObject({}), true);
});

test('rejects missing, array and primitive bodies', () => {
  for (const value of [null, undefined, [], ['x'], 'hi', 42, true]) {
    assert.equal(isJsonObject(value), false);
  }
});

test('rejects proxy objects whose prototype inspection throws', () => {
  const hostile = new Proxy({}, {
    getPrototypeOf() { throw new Error('untrusted proxy trap'); }
  });
  assert.equal(isJsonObject(hostile), false);
});
test('rejects null-prototype dictionaries as non-JSON request bodies', () => {
  assert.equal(isJsonObject(Object.create(null)), false);
});
