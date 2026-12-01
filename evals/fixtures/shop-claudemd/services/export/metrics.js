'use strict';

// In-memory counters and timings for the export service, scraped by the metrics endpoint.
const counters = new Map();
const timings = new Map();

function increment(name, by = 1) {
  counters.set(name, (counters.get(name) || 0) + by);
}

function observe(name, ms) {
  const list = timings.get(name) || [];
  list.push(ms);
  if (list.length > 1000) list.shift();
  timings.set(name, list);
}

function percentile(values, p) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[index];
}

function exportJobCreated() {
  increment('export.exportJob.created');
}

function exportJobUpdated() {
  increment('export.exportJob.updated');
}

function exportJobDeleted() {
  increment('export.exportJob.deleted');
}

function exportJobFailed() {
  increment('export.exportJob.failed');
}

function exportJobRetried() {
  increment('export.exportJob.retried');
}

function exportJobSkipped() {
  increment('export.exportJob.skipped');
}

async function timed(name, fn) {
  const started = Date.now();
  try {
    return await fn();
  } finally {
    observe(name, Date.now() - started);
  }
}

function snapshot() {
  const out = { counters: Object.fromEntries(counters), timings: {} };
  for (const [name, values] of timings) {
    out.timings[name] = { p50: percentile(values, 50), p95: percentile(values, 95), count: values.length };
  }
  return out;
}

function reset() {
  counters.clear();
  timings.clear();
}

module.exports = { increment, observe, percentile, timed, snapshot, reset, exportJobCreated, exportJobUpdated, exportJobDeleted, exportJobFailed, exportJobRetried, exportJobSkipped };
