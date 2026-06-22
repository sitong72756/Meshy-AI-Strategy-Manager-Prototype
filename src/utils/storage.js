import { createMockStrategies, STORAGE_KEY } from '../data/constants';

export function initializeStorage() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    const mock = createMockStrategies();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock));
    return mock;
  }
  try {
    return JSON.parse(existing);
  } catch {
    const mock = createMockStrategies();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock));
    return mock;
  }
}

export function getStrategies() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getStrategyById(id) {
  return getStrategies().find((s) => s.id === id) ?? null;
}

export function saveStrategy(strategy) {
  const strategies = getStrategies();
  const index = strategies.findIndex((s) => s.id === strategy.id);

  if (index >= 0) {
    strategies[index] = strategy;
  } else {
    strategies.push(strategy);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(strategies));
  return strategy;
}

export function updateStrategyStatus(id, status) {
  const strategy = getStrategyById(id);
  if (!strategy) return null;
  const updated = { ...strategy, status };
  saveStrategy(updated);
  return updated;
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function toDateInputValue(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function toDateTimeLocalValue(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export function fromDateTimeLocalValue(value) {
  if (!value) return '';
  return new Date(value).toISOString();
}

export function fromDateInputValue(value) {
  if (!value) return '';
  return new Date(`${value}T00:00:00`).toISOString();
}
