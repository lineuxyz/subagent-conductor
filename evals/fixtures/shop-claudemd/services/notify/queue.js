'use strict';

const QUEUE_URL = process.env['QUEUE_URL'];
const MAX_ATTEMPTS = 3;

// In-process fallback when no external queue is configured.
async function enqueue(job) {
  if (QUEUE_URL) throw new Error('external queue not implemented yet');
  let lastError;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      return await job();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

module.exports = { enqueue };
