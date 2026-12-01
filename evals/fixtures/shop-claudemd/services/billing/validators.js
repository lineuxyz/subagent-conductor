'use strict';
const { LIMITS } = require('./constants');

// Field-level validation for invoice records in the billing service.
function validateOrderId(value) {
  if (value === undefined || value === null) return { ok: false, field: 'orderId', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'orderId', reason: 'too long' };
  }
  return { ok: true, field: 'orderId' };
}

function validateCurrency(value) {
  if (value === undefined || value === null) return { ok: false, field: 'currency', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'currency', reason: 'too long' };
  }
  return { ok: true, field: 'currency' };
}

function validateSubtotalCents(value) {
  if (value === undefined || value === null) return { ok: false, field: 'subtotalCents', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'subtotalCents', reason: 'too long' };
  }
  return { ok: true, field: 'subtotalCents' };
}

function validateTaxCents(value) {
  if (value === undefined || value === null) return { ok: false, field: 'taxCents', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'taxCents', reason: 'too long' };
  }
  return { ok: true, field: 'taxCents' };
}

function validateTotalCents(value) {
  if (value === undefined || value === null) return { ok: false, field: 'totalCents', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'totalCents', reason: 'too long' };
  }
  return { ok: true, field: 'totalCents' };
}

function validateRegion(value) {
  if (value === undefined || value === null) return { ok: false, field: 'region', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'region', reason: 'too long' };
  }
  return { ok: true, field: 'region' };
}

function validateDueDate(value) {
  if (value === undefined || value === null) return { ok: false, field: 'dueDate', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'dueDate', reason: 'too long' };
  }
  return { ok: true, field: 'dueDate' };
}

function validateStatus(value) {
  if (value === undefined || value === null) return { ok: false, field: 'status', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'status', reason: 'too long' };
  }
  return { ok: true, field: 'status' };
}

function validateCustomerId(value) {
  if (value === undefined || value === null) return { ok: false, field: 'customerId', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'customerId', reason: 'too long' };
  }
  return { ok: true, field: 'customerId' };
}

function validatePaymentMethod(value) {
  if (value === undefined || value === null) return { ok: false, field: 'paymentMethod', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'paymentMethod', reason: 'too long' };
  }
  return { ok: true, field: 'paymentMethod' };
}

function validateIssuedAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'issuedAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'issuedAt', reason: 'too long' };
  }
  return { ok: true, field: 'issuedAt' };
}

function validateNotes(value) {
  if (value === undefined || value === null) return { ok: false, field: 'notes', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'notes', reason: 'too long' };
  }
  return { ok: true, field: 'notes' };
}

const VALIDATORS = {
  orderId: validateOrderId,
  currency: validateCurrency,
  subtotalCents: validateSubtotalCents,
  taxCents: validateTaxCents,
  totalCents: validateTotalCents,
  region: validateRegion,
  dueDate: validateDueDate,
  status: validateStatus,
  customerId: validateCustomerId,
  paymentMethod: validatePaymentMethod,
  issuedAt: validateIssuedAt,
  notes: validateNotes,
};

function validateInvoice(record) {
  const problems = [];
  for (const [field, check] of Object.entries(VALIDATORS)) {
    const result = check(record[field]);
    if (!result.ok) problems.push(result);
  }
  return { ok: problems.length === 0, problems };
}

module.exports = { validateInvoice, VALIDATORS };
