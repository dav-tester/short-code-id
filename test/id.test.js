'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { generate, isValid, encodeNumber, decodeNumber, ALPHABETS } = require('../index.js');

test('default length and alphabet', () => {
  const id = generate();
  assert.strictEqual(id.length, 8);
  assert.ok(isValid(id, 'base32'));
});

test('custom length', () => {
  assert.strictEqual(generate(1).length, 1);
  assert.strictEqual(generate(20).length, 20);
  assert.strictEqual(generate(0).length, 8);
});

test('custom alphabet by name', () => {
  const id = generate(30, 'numeric');
  assert.ok(/^[0-9]+$/.test(id));
});

test('custom alphabet as a string', () => {
  const id = generate(10, 'ab');
  assert.ok(/^[ab]+$/.test(id));
});

test('unusable alphabets throw', () => {
  assert.throws(() => generate(4, 'x'));
  assert.throws(() => generate(4, 'aa'));
});

test('ids are not repeated in a batch', () => {
  const seen = new Set();
  for (let i = 0; i < 500; i += 1) seen.add(generate(10));
  assert.strictEqual(seen.size, 500);
});

test('isValid rejects foreign characters', () => {
  assert.strictEqual(isValid('ABC'), true);
  assert.strictEqual(isValid('abc', 'numeric'), false);
  assert.strictEqual(isValid(''), false);
  assert.strictEqual(isValid(null), false);
});

test('base32 excludes the ambiguous characters', () => {
  assert.ok(!ALPHABETS.base32.includes('I'));
  assert.ok(!ALPHABETS.base32.includes('L'));
  assert.ok(!ALPHABETS.base32.includes('O'));
  assert.ok(!ALPHABETS.base32.includes('U'));
});

test('encode and decode round-trip', () => {
  for (const n of [0, 1, 31, 32, 1234, 999999]) {
    const code = encodeNumber(n);
    assert.strictEqual(decodeNumber(code), n);
  }
});

test('encodeNumber rejects negatives', () => {
  assert.throws(() => encodeNumber(-1));
  assert.throws(() => encodeNumber(1.5));
});

test('decodeNumber rejects unknown characters', () => {
  assert.throws(() => decodeNumber('!!'));
});
