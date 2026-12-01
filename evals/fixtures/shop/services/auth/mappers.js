'use strict';

// Converts account records between the database row shape (snake_case) and the API shape (camelCase).
const COLUMN_MAP = {
  email: 'email',
  displayName: 'display_name',
  locale: 'locale',
  timezone: 'timezone',
  role: 'role',
  status: 'status',
  phone: 'phone',
  country: 'country',
  createdAt: 'created_at',
  lastLoginAt: 'last_login_at',
  failedLogins: 'failed_logins',
  mfaEnabled: 'mfa_enabled',
};

function toRow(account) {
  const row = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (account[key] !== undefined) row[column] = account[key];
  }
  return row;
}

function fromRow(row) {
  const account = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (row[column] !== undefined) account[key] = row[column];
  }
  return account;
}

function pick(account, keys) {
  const out = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(account, key)) out[key] = account[key];
  }
  return out;
}

function toPublic(account) {
  return pick(account, ['email', 'displayName', 'locale', 'timezone', 'role', 'status']);
}

function getEmail(account) {
  return account ? account.email : undefined;
}

function getDisplayName(account) {
  return account ? account.displayName : undefined;
}

function getLocale(account) {
  return account ? account.locale : undefined;
}

function getTimezone(account) {
  return account ? account.timezone : undefined;
}

function getRole(account) {
  return account ? account.role : undefined;
}

function getStatus(account) {
  return account ? account.status : undefined;
}

function getPhone(account) {
  return account ? account.phone : undefined;
}

function getCountry(account) {
  return account ? account.country : undefined;
}

function getCreatedAt(account) {
  return account ? account.createdAt : undefined;
}

function getLastLoginAt(account) {
  return account ? account.lastLoginAt : undefined;
}

function getFailedLogins(account) {
  return account ? account.failedLogins : undefined;
}

function getMfaEnabled(account) {
  return account ? account.mfaEnabled : undefined;
}

module.exports = { COLUMN_MAP, toRow, fromRow, pick, toPublic, getEmail, getDisplayName, getLocale, getTimezone, getRole, getStatus, getPhone, getCountry, getCreatedAt, getLastLoginAt, getFailedLogins, getMfaEnabled };
