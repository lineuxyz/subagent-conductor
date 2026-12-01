'use strict';
const { getTaxRate } = require('./tax');
const { formatCents } = require('./totals');

async function buildInvoice(order) {
  const rate = getTaxRate(order.region);
  const taxCents = Math.round(order.subtotal * rate);
  const totalCents = order.subtotal + taxCents;
  return {
    orderId: order.id,
    subtotal: formatCents(order.subtotal),
    tax: formatCents(taxCents),
    total: formatCents(totalCents),
  };
}

module.exports = { buildInvoice };
