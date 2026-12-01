'use strict';

// Shared limits and enumerations for the billing service.
const LIMITS = Object.freeze({
  maxStringLength: 512,
  maxBatchSize: 500,
  maxPageSize: 100,
  defaultPageSize: 25,
});

const STATUSES = Object.freeze(['pending', 'active', 'done', 'failed', 'cancelled']);

const INVOICE_FIELDS = Object.freeze([
  'orderId',
  'currency',
  'subtotalCents',
  'taxCents',
  'totalCents',
  'region',
  'dueDate',
  'status',
  'customerId',
  'paymentMethod',
  'issuedAt',
  'notes',
]);

function isKnownStatus(status) {
  return STATUSES.includes(status);
}

function clampPageSize(size) {
  const n = Number.parseInt(size, 10);
  if (!Number.isFinite(n) || n < 1) return LIMITS.defaultPageSize;
  return Math.min(n, LIMITS.maxPageSize);
}

module.exports = { LIMITS, STATUSES, INVOICE_FIELDS, isKnownStatus, clampPageSize };
