'use strict';
const { render } = require('./templates');
const { sendEmail } = require('./email');
const { enqueue } = require('./queue');

async function notifyOrderShipped(order) {
  const body = render('shipped', { name: order.customerName, orderId: order.id });
  return enqueue(() => sendEmail(order.email, 'Your order has shipped', body));
}

module.exports = { notifyOrderShipped };
