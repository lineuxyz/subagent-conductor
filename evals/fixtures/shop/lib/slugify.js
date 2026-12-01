'use strict';

// Turns a product name into a URL slug: lowercase, ASCII, words joined by single dashes.
function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, '-');
}

module.exports = { slugify };
