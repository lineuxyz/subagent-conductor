'use strict';
const { parseDate } = require('../../lib/dates');

const CRON = process.env.EXPORT_CRON || '0 3 * * *';

// Only the hour field of the cron expression is honored for now.
function nextRun(fromIso) {
  const from = parseDate(fromIso);
  const hour = Number(CRON.split(' ')[1]);
  const next = new Date(from);
  next.setUTCHours(hour, 0, 0, 0);
  if (next <= from) next.setUTCDate(next.getUTCDate() + 1);
  return next;
}

module.exports = { nextRun };
