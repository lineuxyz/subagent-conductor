'use strict';
const { LIMITS } = require('./constants');

// Field-level validation for exportJob records in the export service.
function validateJobId(value) {
  if (value === undefined || value === null) return { ok: false, field: 'jobId', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'jobId', reason: 'too long' };
  }
  return { ok: true, field: 'jobId' };
}

function validateFormat(value) {
  if (value === undefined || value === null) return { ok: false, field: 'format', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'format', reason: 'too long' };
  }
  return { ok: true, field: 'format' };
}

function validateRequestedBy(value) {
  if (value === undefined || value === null) return { ok: false, field: 'requestedBy', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'requestedBy', reason: 'too long' };
  }
  return { ok: true, field: 'requestedBy' };
}

function validateRowCount(value) {
  if (value === undefined || value === null) return { ok: false, field: 'rowCount', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'rowCount', reason: 'too long' };
  }
  return { ok: true, field: 'rowCount' };
}

function validateStartedAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'startedAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'startedAt', reason: 'too long' };
  }
  return { ok: true, field: 'startedAt' };
}

function validateFinishedAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'finishedAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'finishedAt', reason: 'too long' };
  }
  return { ok: true, field: 'finishedAt' };
}

function validateStatus(value) {
  if (value === undefined || value === null) return { ok: false, field: 'status', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'status', reason: 'too long' };
  }
  return { ok: true, field: 'status' };
}

function validateFileName(value) {
  if (value === undefined || value === null) return { ok: false, field: 'fileName', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'fileName', reason: 'too long' };
  }
  return { ok: true, field: 'fileName' };
}

function validateColumns(value) {
  if (value === undefined || value === null) return { ok: false, field: 'columns', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'columns', reason: 'too long' };
  }
  return { ok: true, field: 'columns' };
}

function validateFilter(value) {
  if (value === undefined || value === null) return { ok: false, field: 'filter', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'filter', reason: 'too long' };
  }
  return { ok: true, field: 'filter' };
}

function validatePriority(value) {
  if (value === undefined || value === null) return { ok: false, field: 'priority', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'priority', reason: 'too long' };
  }
  return { ok: true, field: 'priority' };
}

function validateRetries(value) {
  if (value === undefined || value === null) return { ok: false, field: 'retries', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'retries', reason: 'too long' };
  }
  return { ok: true, field: 'retries' };
}

const VALIDATORS = {
  jobId: validateJobId,
  format: validateFormat,
  requestedBy: validateRequestedBy,
  rowCount: validateRowCount,
  startedAt: validateStartedAt,
  finishedAt: validateFinishedAt,
  status: validateStatus,
  fileName: validateFileName,
  columns: validateColumns,
  filter: validateFilter,
  priority: validatePriority,
  retries: validateRetries,
};

function validateExportJob(record) {
  const problems = [];
  for (const [field, check] of Object.entries(VALIDATORS)) {
    const result = check(record[field]);
    if (!result.ok) problems.push(result);
  }
  return { ok: problems.length === 0, problems };
}

module.exports = { validateExportJob, VALIDATORS };
