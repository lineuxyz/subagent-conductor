'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { slugify } = require('../lib/slugify');

test('lowercases and joins words', () => {
  assert.equal(slugify('Blue Shirt'), 'blue-shirt');
});

test('collapses repeated separators', () => {
  assert.equal(slugify('Blue  --  Shirt'), 'blue-shirt');
});

test('trims leading and trailing separators', () => {
  assert.equal(slugify('  Blue Shirt! '), 'blue-shirt');
});
