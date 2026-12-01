'use strict';
const { toCsv } = require('./csv');
const { writeExport, readExport } = require('./files');
const { nextRun } = require('./schedule');

const { LOG_LEVEL } = process.env;

async function exportOrders(orders, name) {
  const csv = toCsv(orders, ['id', 'email', 'totalCents']);
  const path = await writeExport(name, csv);
  if (LOG_LEVEL === 'debug') console.log(`export written to ${path}`);
  return path;
}

module.exports = { exportOrders, readExport, nextRun };
