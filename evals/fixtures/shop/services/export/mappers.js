'use strict';

// Converts exportJob records between the database row shape (snake_case) and the API shape (camelCase).
const COLUMN_MAP = {
  jobId: 'job_id',
  format: 'format',
  requestedBy: 'requested_by',
  rowCount: 'row_count',
  startedAt: 'started_at',
  finishedAt: 'finished_at',
  status: 'status',
  fileName: 'file_name',
  columns: 'columns',
  filter: 'filter',
  priority: 'priority',
  retries: 'retries',
};

function toRow(exportJob) {
  const row = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (exportJob[key] !== undefined) row[column] = exportJob[key];
  }
  return row;
}

function fromRow(row) {
  const exportJob = {};
  for (const [key, column] of Object.entries(COLUMN_MAP)) {
    if (row[column] !== undefined) exportJob[key] = row[column];
  }
  return exportJob;
}

function pick(exportJob, keys) {
  const out = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(exportJob, key)) out[key] = exportJob[key];
  }
  return out;
}

function toPublic(exportJob) {
  return pick(exportJob, ['jobId', 'format', 'requestedBy', 'rowCount', 'startedAt', 'finishedAt']);
}

function getJobId(exportJob) {
  return exportJob ? exportJob.jobId : undefined;
}

function getFormat(exportJob) {
  return exportJob ? exportJob.format : undefined;
}

function getRequestedBy(exportJob) {
  return exportJob ? exportJob.requestedBy : undefined;
}

function getRowCount(exportJob) {
  return exportJob ? exportJob.rowCount : undefined;
}

function getStartedAt(exportJob) {
  return exportJob ? exportJob.startedAt : undefined;
}

function getFinishedAt(exportJob) {
  return exportJob ? exportJob.finishedAt : undefined;
}

function getStatus(exportJob) {
  return exportJob ? exportJob.status : undefined;
}

function getFileName(exportJob) {
  return exportJob ? exportJob.fileName : undefined;
}

function getColumns(exportJob) {
  return exportJob ? exportJob.columns : undefined;
}

function getFilter(exportJob) {
  return exportJob ? exportJob.filter : undefined;
}

function getPriority(exportJob) {
  return exportJob ? exportJob.priority : undefined;
}

function getRetries(exportJob) {
  return exportJob ? exportJob.retries : undefined;
}

module.exports = { COLUMN_MAP, toRow, fromRow, pick, toPublic, getJobId, getFormat, getRequestedBy, getRowCount, getStartedAt, getFinishedAt, getStatus, getFileName, getColumns, getFilter, getPriority, getRetries };
