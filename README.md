# short-code-id

Short random identifiers for URLs, invoices, referral codes and anywhere a
UUID is too long. Uses `crypto.randomBytes`, so ids are unpredictable, and the
alphabet is configurable.

## Install

```sh
npm install short-code-id
```

## Usage

```js
const { generate, isValid, encodeNumber, decodeNumber } = require('short-code-id');

generate();               // '7Q2M9XKD'  (base32, 8 chars)
generate(12, 'base58');   // '3kQp9ZtVn2Xa'
isValid('7Q2M9XKD');      // true
isValid('7Q2M9XK0');      // false, 0 is not in base32

encodeNumber(1234);       // '16'
decodeNumber('16');       // 1234
```

## Alphabets

| name | characters |
| --- | --- |
| `base32` | Crockford base32, no `I`, `L`, `O`, `U` |
| `base58` | no `0`, `O`, `I`, `l` |
| `alphanumeric` | `0-9A-Za-z` |
| `numeric` | `0-9` |
| `lower` | `a-z` |

A custom string of at least two characters is also accepted.

## API

| function | description |
| --- | --- |
| `generate(length?, alphabet?)` | random id |
| `isValid(id, alphabet?)` | character check |
| `encodeNumber(n, alphabet?)` | integer to code |
| `decodeNumber(code, alphabet?)` | code to integer |
| `getDefaults()` | current length and alphabet |

## Notes

- Randomness is unbiased: indices are rejected when they would skew the
  distribution.
- Default length is 8 characters of base32 (~40 bits).

## License

MIT
