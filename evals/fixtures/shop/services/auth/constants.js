'use strict';

// Shared limits and enumerations for the auth service.
const LIMITS = Object.freeze({
  maxStringLength: 512,
  maxBatchSize: 500,
  maxPageSize: 100,
  defaultPageSize: 25,
});

const STATUSES = Object.freeze(['pending', 'active', 'done', 'failed', 'cancelled']);

const ACCOUNT_FIELDS = Object.freeze([
  'email',
  'displayName',
  'locale',
  'timezone',
  'role',
  'status',
  'phone',
  'country',
  'createdAt',
  'lastLoginAt',
  'failedLogins',
  'mfaEnabled',
]);

function isKnownStatus(status) {
  return STATUSES.includes(status);
}

function clampPageSize(size) {
  const n = Number.parseInt(size, 10);
  if (!Number.isFinite(n) || n < 1) return LIMITS.defaultPageSize;
  return Math.min(n, LIMITS.maxPageSize);
}

module.exports = { LIMITS, STATUSES, ACCOUNT_FIELDS, isKnownStatus, clampPageSize };
