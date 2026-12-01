'use strict';
const { LIMITS } = require('./constants');

// Field-level validation for message records in the notify service.
function validateMessageId(value) {
  if (value === undefined || value === null) return { ok: false, field: 'messageId', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'messageId', reason: 'too long' };
  }
  return { ok: true, field: 'messageId' };
}

function validateChannel(value) {
  if (value === undefined || value === null) return { ok: false, field: 'channel', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'channel', reason: 'too long' };
  }
  return { ok: true, field: 'channel' };
}

function validateRecipient(value) {
  if (value === undefined || value === null) return { ok: false, field: 'recipient', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'recipient', reason: 'too long' };
  }
  return { ok: true, field: 'recipient' };
}

function validateTemplate(value) {
  if (value === undefined || value === null) return { ok: false, field: 'template', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'template', reason: 'too long' };
  }
  return { ok: true, field: 'template' };
}

function validateLocale(value) {
  if (value === undefined || value === null) return { ok: false, field: 'locale', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'locale', reason: 'too long' };
  }
  return { ok: true, field: 'locale' };
}

function validateStatus(value) {
  if (value === undefined || value === null) return { ok: false, field: 'status', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'status', reason: 'too long' };
  }
  return { ok: true, field: 'status' };
}

function validateAttempts(value) {
  if (value === undefined || value === null) return { ok: false, field: 'attempts', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'attempts', reason: 'too long' };
  }
  return { ok: true, field: 'attempts' };
}

function validateScheduledAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'scheduledAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'scheduledAt', reason: 'too long' };
  }
  return { ok: true, field: 'scheduledAt' };
}

function validateSentAt(value) {
  if (value === undefined || value === null) return { ok: false, field: 'sentAt', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'sentAt', reason: 'too long' };
  }
  return { ok: true, field: 'sentAt' };
}

function validatePriority(value) {
  if (value === undefined || value === null) return { ok: false, field: 'priority', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'priority', reason: 'too long' };
  }
  return { ok: true, field: 'priority' };
}

function validateCampaign(value) {
  if (value === undefined || value === null) return { ok: false, field: 'campaign', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'campaign', reason: 'too long' };
  }
  return { ok: true, field: 'campaign' };
}

function validateErrorCode(value) {
  if (value === undefined || value === null) return { ok: false, field: 'errorCode', reason: 'required' };
  if (typeof value === 'string' && value.length > LIMITS.maxStringLength) {
    return { ok: false, field: 'errorCode', reason: 'too long' };
  }
  return { ok: true, field: 'errorCode' };
}

const VALIDATORS = {
  messageId: validateMessageId,
  channel: validateChannel,
  recipient: validateRecipient,
  template: validateTemplate,
  locale: validateLocale,
  status: validateStatus,
  attempts: validateAttempts,
  scheduledAt: validateScheduledAt,
  sentAt: validateSentAt,
  priority: validatePriority,
  campaign: validateCampaign,
  errorCode: validateErrorCode,
};

function validateMessage(record) {
  const problems = [];
  for (const [field, check] of Object.entries(VALIDATORS)) {
    const result = check(record[field]);
    if (!result.ok) problems.push(result);
  }
  return { ok: problems.length === 0, problems };
}

module.exports = { validateMessage, VALIDATORS };
