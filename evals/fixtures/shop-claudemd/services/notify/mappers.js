'use strict';

// Converts message records between the database row shape (snake_case) and the API shape (camelCase).
const COLUMN_MAP = {
  messageId: 'message_id',
  channel: 'channel',
  recipient: 'recipient',
  template: 'template',
  locale: 'locale',
  status: 'status',
  attempts: 'attempts',
  scheduledAt: 'scheduled_at',
  sentAt: 'sent_at',
  priority: 'priority',
  campaign: 'campaign',
  errorCode: 'error_code',
};

function toRow(message) {
  const row = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (message[key] !== undefined) row[column] = message[key];
  }
  return row;
}

function fromRow(row) {
  const message = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (row[column] !== undefined) message[key] = row[column];
  }
  return message;
}

function pick(message, keys) {
  const out = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(message, key)) out[key] = message[key];
  }
  return out;
}

function toPublic(message) {
  return pick(message, ['messageId', 'channel', 'recipient', 'template', 'locale', 'status']);
}

function getMessageId(message) {
  return message ? message.messageId : undefined;
}

function getChannel(message) {
  return message ? message.channel : undefined;
}

function getRecipient(message) {
  return message ? message.recipient : undefined;
}

function getTemplate(message) {
  return message ? message.template : undefined;
}

function getLocale(message) {
  return message ? message.locale : undefined;
}

function getStatus(message) {
  return message ? message.status : undefined;
}

function getAttempts(message) {
  return message ? message.attempts : undefined;
}

function getScheduledAt(message) {
  return message ? message.scheduledAt : undefined;
}

function getSentAt(message) {
  return message ? message.sentAt : undefined;
}

function getPriority(message) {
  return message ? message.priority : undefined;
}

function getCampaign(message) {
  return message ? message.campaign : undefined;
}

function getErrorCode(message) {
  return message ? message.errorCode : undefined;
}

module.exports = { COLUMN_MAP, toRow, fromRow, pick, toPublic, getMessageId, getChannel, getRecipient, getTemplate, getLocale, getStatus, getAttempts, getScheduledAt, getSentAt, getPriority, getCampaign, getErrorCode };
