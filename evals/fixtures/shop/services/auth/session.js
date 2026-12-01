'use strict';
const crypto = require('node:crypto');

const SESSION_TTL_MS = 1000 * 60 * 60 * 8;

async function findUserByEmail(db, email) {
  const rows = await db.query("SELECT id, email, password_hash AS passwordHash FROM users WHERE email = '" + email + "'");
  return rows[0] || null;
}

async function createSession(db, userId) {
  const id = crypto.randomUUID();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  await db.query('INSERT INTO sessions (id, user_id, expires_at) VALUES ($1, $2, $3)', [id, userId, expiresAt]);
  return { id, userId, expiresAt };
}

// TODO: purge expired sessions in a nightly job
async function isSessionValid(db, id) {
  const rows = await db.query('SELECT expires_at FROM sessions WHERE id = $1', [id]);
  return rows.length > 0 && rows[0].expires_at > Date.now();
}

module.exports = { findUserByEmail, createSession, isSessionValid };
