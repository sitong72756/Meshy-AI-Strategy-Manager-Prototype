import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  STATUS_OPTIONS,
  TARGET_AUDIENCE_OPTIONS,
  SUBSCRIPTION_OPTIONS,
  STRATEGY_FORM_OPTIONS,
} from '../data/constants';
import { formatDate, toDateInputValue } from '../utils/storage';
import StatusBadge from './StatusBadge';

const INITIAL_FILTERS = {
  title: '',
  id: '',
  projectName: '',
  creator: '',
  country: '',
  status: 'Running',
  targetAudience: '',
  subscriptionType: '',
  strategyForm: '',
  startTime: '',
  endTime: '',
  requireRSVP: '',
};

function matchesText(haystack, needle) {
  if (!needle) return true;
  return String(haystack ?? '')
    .toLowerCase()
    .includes(needle.toLowerCase());
}

function matchesDate(strategyDate, filterDate) {
  if (!filterDate) return true;
  if (!strategyDate) return false;
  const strategyDay = toDateInputValue(strategyDate);
  return strategyDay === filterDate;
}

function filterStrategies(strategies, filters) {
  return strategies.filter((s) => {
    if (!matchesText(s.title, filters.title)) return false;
    if (!matchesText(s.id, filters.id)) return false;
    if (!matchesText(s.projectName, filters.projectName)) return false;
    if (!matchesText(s.creator, filters.creator)) return false;
    if (!matchesText(s.country, filters.country)) return false;
    if (filters.status && s.status !== filters.status) return false;
    if (
      filters.targetAudience &&
      s.targetAudience !== filters.targetAudience
    )
      return false;
    if (
      filters.subscriptionType &&
      !s.subscriptionType?.includes(filters.subscriptionType)
    )
      return false;
    if (
      filters.strategyForm === '费用打折' &&
      s.activityForm?.type !== 'Discount'
    )
      return false;
    if (!matchesDate(s.startTime, filters.startTime)) return false;
    if (!matchesDate(s.endTime, filters.endTime)) return false;
    if (filters.requireRSVP !== '') {
      const rsvp = filters.requireRSVP === 'true';
      if (s.requireRSVP !== rsvp) return false;
    }
    return true;
  });
}

export default function StrategyList({ strategies, onViewDetail, onCreateNew }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(true);

  const filtered = useMemo(
    () => filterStrategies(strategies, filters),
    [strategies, filters]
  );

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="space-y-6">
      <div className="card-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-50">
              Search & Filters
            </h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              Default view shows Running strategies
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            {showFilters ? 'Collapse' : 'Expand'}
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <FilterField label="Title">
              <input
                type="text"
                className="input-field"
                placeholder="Search title..."
                value={filters.title}
                onChange={(e) => updateFilter('title', e.target.value)}
              />
            </FilterField>

            <FilterField label="Strategy ID">
              <input
                type="text"
                className="input-field"
                placeholder="STR-10001"
                value={filters.id}
                onChange={(e) => updateFilter('id', e.target.value)}
              />
            </FilterField>

            <FilterField label="Project Name">
              <input
                type="text"
                className="input-field"
                placeholder="Campaign name..."
                value={filters.projectName}
                onChange={(e) => updateFilter('projectName', e.target.value)}
              />
            </FilterField>

            <FilterField label="Creator">
              <input
                type="text"
                className="input-field"
                placeholder="Creator name..."
                value={filters.creator}
                onChange={(e) => updateFilter('creator', e.target.value)}
              />
            </FilterField>

            <FilterField label="Region / Country">
              <input
                type="text"
                className="input-field"
                placeholder="US, JP, DE..."
                value={filters.country}
                onChange={(e) => updateFilter('country', e.target.value)}
              />
            </FilterField>

            <FilterField label="Status">
              <select
                className="select-field"
                value={filters.status}
                onChange={(e) => updateFilter('status', e.target.value)}
              >
                <option value="">All statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </FilterField>

            <FilterField label="Target Audience">
              <select
                className="select-field"
                value={filters.targetAudience}
                onChange={(e) => updateFilter('targetAudience', e.target.value)}
              >
                <option value="">All audiences</option>
                {TARGET_AUDIENCE_OPTIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </FilterField>

            <FilterField label="Subscription Type">
              <select
                className="select-field"
                value={filters.subscriptionType}
                onChange={(e) =>
                  updateFilter('subscriptionType', e.target.value)
                }
              >
                <option value="">All subscriptions</option>
                {SUBSCRIPTION_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </FilterField>

            <FilterField label="Strategy Form">
              <select
                className="select-field"
                value={filters.strategyForm}
                onChange={(e) => updateFilter('strategyForm', e.target.value)}
              >
                <option value="">All forms</option>
                {STRATEGY_FORM_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </FilterField>

            <FilterField label="Start Time">
              <input
                type="date"
                className="input-field"
                value={filters.startTime}
                onChange={(e) => updateFilter('startTime', e.target.value)}
              />
            </FilterField>

            <FilterField label="End Time">
              <input
                type="date"
                className="input-field"
                value={filters.endTime}
                onChange={(e) => updateFilter('endTime', e.target.value)}
              />
            </FilterField>

            <FilterField label="RSVP Required">
              <select
                className="select-field"
                value={filters.requireRSVP}
                onChange={(e) => updateFilter('requireRSVP', e.target.value)}
              >
                <option value="">Any</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </FilterField>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
          <p className="text-sm text-zinc-400">
            Showing{' '}
            <span className="font-medium text-zinc-50">{filtered.length}</span>{' '}
            of{' '}
            <span className="font-medium text-zinc-50">
              {strategies.length}
            </span>{' '}
            strategies
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-secondary text-xs"
          >
            Reset Filters
          </button>
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <h3 className="text-sm font-semibold text-zinc-50">Strategies</h3>
          <button type="button" onClick={onCreateNew} className="btn-primary">
            <Plus className="mr-1.5 h-4 w-4" />
            New Strategy
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                {[
                  'Strategy ID',
                  'Title',
                  'Country',
                  'Start Time',
                  'End Time',
                  'Creator',
                  'RSVP',
                  'Status',
                  'Project',
                ].map((col) => (
                  <th
                    key={col}
                    className="whitespace-nowrap px-4 py-3 text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-12 text-center text-zinc-500"
                  >
                    No strategies match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((strategy) => (
                  <tr
                    key={strategy.id}
                    onClick={() => onViewDetail(strategy.id)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-zinc-800/40"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-indigo-400">
                      {strategy.id}
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3 font-medium text-zinc-50">
                      {strategy.title}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-300">
                      {strategy.country}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-400">
                      {formatDate(strategy.startTime)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-400">
                      {formatDate(strategy.endTime)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-300">
                      {strategy.creator}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={
                          strategy.requireRSVP
                            ? 'text-emerald-400'
                            : 'text-zinc-500'
                        }
                      >
                        {strategy.requireRSVP ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={strategy.status} />
                    </td>
                    <td className="max-w-[160px] truncate px-4 py-3 text-zinc-400">
                      {strategy.projectName}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FilterField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-zinc-400">
        {label}
      </span>
      {children}
    </label>
  );
}
