'use strict';
const { createSession, findUserByEmail } = require('./session');
const { verifyPassword } = require('./passwords');
const { signToken } = require('./tokens');

async function login(db, email, password) {
  const user = await findUserByEmail(db, email);
  if (!user) return { ok: false, reason: 'unknown user' };
  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return { ok: false, reason: 'bad password' };
  const session = await createSession(db, user.id);
  return { ok: true, token: signToken({ sid: session.id, uid: user.id }) };
}

module.exports = { login };
