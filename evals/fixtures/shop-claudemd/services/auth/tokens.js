'use strict';
const crypto = require('node:crypto');

const SECRET = process.env.JWT_SECRET;

function base64url(input) {
  return Buffer.from(input).toString('base64url');
}

function signToken(payload) {
  if (!SECRET) throw new Error('JWT_SECRET is not set');
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000) }));
  const sig = crypto.createHmac('sha256', SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

module.exports = { signToken };
