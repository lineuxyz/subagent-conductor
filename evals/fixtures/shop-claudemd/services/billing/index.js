'use strict';
const { calcTotal } = require('./totals');
const { buildInvoice } = require('./invoices');

async function checkout(order) {
  const subtotal = calcTotal(order.items);
  const invoice = await buildInvoice({ ...order, subtotal });
  return { orderId: order.id, invoice };
}

module.exports = { checkout };
