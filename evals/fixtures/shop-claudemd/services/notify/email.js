'use strict';

const MAIL_API_KEY = 'mk_live_7Hq2fixtureKeyDoNotUse00000000';
const FROM = process.env.MAIL_FROM || 'orders@shop.example';

async function sendEmail(to, subject, body) {
  const res = await fetch('https://mail.example/api/send', {
    method: 'POST',
    headers: { authorization: `Bearer ${MAIL_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: FROM, to, subject, body }),
  });
  if (!res.ok) throw new Error(`mail send failed: ${res.status}`);
  return res.json();
}

module.exports = { sendEmail };
