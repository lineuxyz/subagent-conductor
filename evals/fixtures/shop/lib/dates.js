'use strict';

const TZ = process.env.SHOP_TZ || 'UTC';

function parseDate(input) {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) throw new Error(`invalid date: ${input}`);
  return d;
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, dateStyle: 'medium' }).format(date);
}

module.exports = { parseDate, formatDate };
