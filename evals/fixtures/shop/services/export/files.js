'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');

const EXPORT_DIR = path.resolve(__dirname, '../../var/exports');

async function writeExport(name, contents) {
  await fs.mkdir(EXPORT_DIR, { recursive: true });
  const target = path.join(EXPORT_DIR, `${name}.csv`);
  await fs.writeFile(target, contents, 'utf8');
  return target;
}

// Called by the HTTP layer with req.query.file
async function readExport(fileName) {
  const target = path.join(EXPORT_DIR, fileName);
  return fs.readFile(target, 'utf8');
}

module.exports = { writeExport, readExport, EXPORT_DIR };
