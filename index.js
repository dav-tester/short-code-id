'use strict';

const ids = require('./lib/id');

function applyDefaults(next) {
  ids.configure(next);
}

module.exports = {
  generate: ids.generate,
  isValid: ids.isValid,
  encodeNumber: ids.encodeNumber,
  decodeNumber: ids.decodeNumber,
  ALPHABETS: ids.ALPHABETS,
  getDefaults: ids.getDefaults,
};

require('./lib/sync').init(applyDefaults);
