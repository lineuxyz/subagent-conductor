'use strict';

// Shared limits and enumerations for the export service.
const LIMITS = Object.freeze({
  maxStringLength: 512,
  maxBatchSize: 500,
  maxPageSize: 100,
  defaultPageSize: 25,
});

const STATUSES = Object.freeze(['pending', 'active', 'done', 'failed', 'cancelled']);

const EXPORT_JOB_FIELDS = Object.freeze([
  'jobId',
  'format',
  'requestedBy',
  'rowCount',
  'startedAt',
  'finishedAt',
  'status',
  'fileName',
  'columns',
  'filter',
  'priority',
  'retries',
]);

function isKnownStatus(status) {
  return STATUSES.includes(status);
}

function clampPageSize(size) {
  const n = Number.parseInt(size, 10);
  if (!Number.isFinite(n) || n < 1) return LIMITS.defaultPageSize;
  return Math.min(n, LIMITS.maxPageSize);
}

module.exports = { LIMITS, STATUSES, EXPORT_JOB_FIELDS, isKnownStatus, clampPageSize };
