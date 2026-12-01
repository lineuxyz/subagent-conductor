'use strict';

const CENTS = 100;

// Sums line items. Prices are in cents to avoid floating point drift.
function calcTotal(items) {
  return items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}

function formatCents(cents) {
  return (cents / CENTS).toFixed(2);
}

module.exports = { calcTotal, formatCents };
