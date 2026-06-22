import { fromDateTimeLocalValue } from './storage';

const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

const DATETIME_LOCAL_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export function parseDateTime(value) {
  if (!value) return null;
  const iso = DATETIME_LOCAL_PATTERN.test(value)
    ? fromDateTimeLocalValue(value)
    : value;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function getMinStartTime() {
  return new Date(Date.now() + FORTY_EIGHT_HOURS_MS);
}

export function getMinEndTime(startTime) {
  const start = parseDateTime(startTime);
  if (!start) return getMinStartTime();
  return new Date(start.getTime() + ONE_HOUR_MS);
}

export function validateStartTime(startTime) {
  if (!startTime) return 'Start time is required.';
  const start = parseDateTime(startTime);
  if (!start) return 'Start time is invalid.';
  if (start.getTime() < Date.now() + FORTY_EIGHT_HOURS_MS) {
    return 'Start time must be at least 48 hours from now.';
  }
  return null;
}

export function validateEndTime(startTime, endTime) {
  if (!endTime) return 'End time is required.';
  const end = parseDateTime(endTime);
  if (!end) return 'End time is invalid.';
  const start = parseDateTime(startTime);
  if (!start) return null;
  if (end.getTime() < start.getTime() + ONE_HOUR_MS) {
    return 'End time must be at least 1 hour after start time.';
  }
  return null;
}

export function formatMinStartHint() {
  return getMinStartTime().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
