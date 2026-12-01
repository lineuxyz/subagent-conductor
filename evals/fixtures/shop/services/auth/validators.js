'use strict';
const { LIMITS } = require('./constants');

// Field-level validation for account records in the auth service.
function validateEmail(value) {
  if (value === undefined || value === null) return { ok: false, field: 'email', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'email', reason: 'too long' };
  }
  return { ok: true, field: 'email' };
}

function validateDisplayName(value) {
  if (value === undefined || value === null) return { ok: false, field: 'displayName', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'displayName', reason: 'too long' };
  }
  return { ok: true, field: 'displayName' };
}

function validateLocale(value) {
  if (value === undefined || value === null) return { ok: false, field: 'locale', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'locale', reason: 'too long' };
  }
  return { ok: true, field: 'locale' };
}

function validateTimezone(value) {
  if (value === undefined || value === null) return { ok: false, field: 'timezone', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'timezone', reason: 'too long' };
  }
  return { ok: true, field: 'timezone' };
}

function validateRole(value) {
  if (value === undefined || value === null) return { ok: false, field: 'role', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'role', reason: 'too long' };
  }
  return { ok: true, field: 'role' };
}

function validateStatus(value) {
  if (value === undefined || value === null) return { ok: false, field: 'status', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'status', reason: 'too long' };
  }
  return { ok: true, field: 'status' };
}

function validatePhone(value) {
  if (value === undefined || value === null) return { ok: false, field: 'phone', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'phone', reason: 'too long' };
  }
  return { ok: true, field: 'phone' };
}

function validateCountry(value) {
  if (value === undefined || value === null) return { ok: false, field: 'country', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'country', reason: 'too long' };
  }
  return { ok: true, field: 'country' };
}

function validateCreatedAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'createdAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'createdAt', reason: 'too long' };
  }
  return { ok: true, field: 'createdAt' };
}

function validateLastLoginAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'lastLoginAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'lastLoginAt', reason: 'too long' };
  }
  return { ok: true, field: 'lastLoginAt' };
}

function validateFailedLogins(value) {
  if (value === undefined || value === null) return { ok: false, field: 'failedLogins', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'failedLogins', reason: 'too long' };
  }
  return { ok: true, field: 'failedLogins' };
}

function validateMfaEnabled(value) {
  if (value === undefined || value === null) return { ok: false, field: 'mfaEnabled', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'mfaEnabled', reason: 'too long' };
  }
  return { ok: true, field: 'mfaEnabled' };
}

const VALIDATORS = {
  email: validateEmail,
  displayName: validateDisplayName,
  locale: validateLocale,
  timezone: validateTimezone,
  role: validateRole,
  status: validateStatus,
  phone: validatePhone,
  country: validateCountry,
  createdAt: validateCreatedAt,
  lastLoginAt: validateLastLoginAt,
  failedLogins: validateFailedLogins,
  mfaEnabled: validateMfaEnabled,
};

function validateAccount(record) {
  const problems = [];
  for (const [field, check] of Object.entries(VALIDATORS)) {
    const result = check(record[field]);
    if (!result.ok) problems.push(result);
  }
  return { ok: problems.length === 0, problems };
}

module.exports = { validateAccount, VALIDATORS };
