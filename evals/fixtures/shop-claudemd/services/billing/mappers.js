'use strict';

// Converts invoice records between the database row shape (snake_case) and the API shape (camelCase).
const COLUMN_MAP = {
  orderId: 'order_id',
  currency: 'currency',
  subtotalCents: 'subtotal_cents',
  taxCents: 'tax_cents',
  totalCents: 'total_cents',
  region: 'region',
  dueDate: 'due_date',
  status: 'status',
  customerId: 'customer_id',
  paymentMethod: 'payment_method',
  issuedAt: 'issued_at',
  notes: 'notes',
};

function toRow(invoice) {
  const row = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (invoice[key] !== undefined) row[column] = invoice[key];
  }
  return row;
}

function fromRow(row) {
  const invoice = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (row[column] !== undefined) invoice[key] = row[column];
  }
  return invoice;
}

function pick(invoice, keys) {
  const out = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(invoice, key)) out[key] = invoice[key];
  }
  return out;
}

function toPublic(invoice) {
  return pick(invoice, ['orderId', 'currency', 'subtotalCents', 'taxCents', 'totalCents', 'region']);
}

function getOrderId(invoice) {
  return invoice ? invoice.orderId : undefined;
}

function getCurrency(invoice) {
  return invoice ? invoice.currency : undefined;
}

function getSubtotalCents(invoice) {
  return invoice ? invoice.subtotalCents : undefined;
}

function getTaxCents(invoice) {
  return invoice ? invoice.taxCents : undefined;
}

function getTotalCents(invoice) {
  return invoice ? invoice.totalCents : undefined;
}

function getRegion(invoice) {
  return invoice ? invoice.region : undefined;
}

function getDueDate(invoice) {
  return invoice ? invoice.dueDate : undefined;
}

function getStatus(invoice) {
  return invoice ? invoice.status : undefined;
}

function getCustomerId(invoice) {
  return invoice ? invoice.customerId : undefined;
}

function getPaymentMethod(invoice) {
  return invoice ? invoice.paymentMethod : undefined;
}

function getIssuedAt(invoice) {
  return invoice ? invoice.issuedAt : undefined;
}

function getNotes(invoice) {
  return invoice ? invoice.notes : undefined;
}

module.exports = { COLUMN_MAP, toRow, fromRow, pick, toPublic, getOrderId, getCurrency, getSubtotalCents, getTaxCents, getTotalCents, getRegion, getDueDate, getStatus, getCustomerId, getPaymentMethod, getIssuedAt, getNotes };
