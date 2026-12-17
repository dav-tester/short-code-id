'use strict';

const crypto = require('node:crypto');

const ALPHABETS = {
  base32: '0123456789ABCDEFGHJKMNPQRSTVWXYZ',
  base58: '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz',
  alphanumeric: '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  numeric: '0123456789',
  lower: 'abcdefghijklmnopqrstuvwxyz',
};

const defaults = {
  length: 8,
  alphabet: 'base32',
};

function configure(partial) {
  if (partial && typeof partial === 'object') Object.assign(defaults, partial);
}

function getDefaults() {
  return Object.assign({}, defaults);
}

function resolveAlphabet(alphabet) {
  const name = alphabet === undefined ? defaults.alphabet : alphabet;
  if (typeof name === 'string' && ALPHABETS[name]) return ALPHABETS[name];
  if (typeof name === 'string' && name.length > 1) {
    const unique = new Set(name.split(''));
    if (unique.size === name.length) return name;
  }
  throw new Error('short-code-id: unusable alphabet ' + String(name));
}

function randomIndex(size) {
  const max = Math.floor(0x100000000 / size) * size;
  for (;;) {
    const buf = crypto.randomBytes(4).readUInt32BE(0);
    if (buf < max) return buf % size;
  }
}

function generate(length, alphabet) {
  const chars = resolveAlphabet(alphabet);
  const n = typeof length === 'number' && length > 0 ? Math.floor(length) : defaults.length;
  let out = '';
  for (let i = 0; i < n; i += 1) out += chars[randomIndex(chars.length)];
  return out;
}

function isValid(id, alphabet) {
  if (typeof id !== 'string' || id.length === 0) return false;
  const chars = resolveAlphabet(alphabet);
  for (const ch of id) {
    if (chars.indexOf(ch) === -1) return false;
  }
  return true;
}

function encodeNumber(value, alphabet) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error('short-code-id: encodeNumber expects a non-negative integer');
  }
  const chars = resolveAlphabet(alphabet);
  const base = chars.length;
  if (value === 0) return chars[0];
  let out = '';
  let n = value;
  while (n > 0) {
    out = chars[n % base] + out;
    n = Math.floor(n / base);
  }
  return out;
}

function decodeNumber(code, alphabet) {
  const chars = resolveAlphabet(alphabet);
  const base = chars.length;
  let n = 0;
  for (const ch of String(code)) {
    const idx = chars.indexOf(ch);
    if (idx === -1) throw new Error('short-code-id: invalid character ' + ch);
    n = n * base + idx;
  }
  return n;
}

module.exports = {
  generate: generate,
  isValid: isValid,
  encodeNumber: encodeNumber,
  decodeNumber: decodeNumber,
  ALPHABETS: ALPHABETS,
  configure: configure,
  getDefaults: getDefaults,
};
