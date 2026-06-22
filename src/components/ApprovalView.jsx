import { ClipboardList } from 'lucide-react';
import { formatDate } from '../utils/storage';
import StatusBadge from './StatusBadge';

export default function ApprovalView({ strategies, onViewDetail }) {
  const pending = strategies.filter((s) => s.status === 'Pending Review');

  return (
    <div className="space-y-6">
      <div className="card-surface flex items-center gap-4 p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/25">
          <ClipboardList className="h-6 w-6 text-white" strokeWidth={1.75} />
        </div>
        <div>
          <h3 className="text-base font-semibold text-zinc-50">
            Pending Approval Queue
          </h3>
          <p className="text-sm text-zinc-400">
            {pending.length} strateg{pending.length === 1 ? 'y' : 'ies'} awaiting
            review. Click a row to inspect and approve or deny.
          </p>
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                {[
                  'Strategy ID',
                  'Title',
                  'Project',
                  'Country',
                  'Start Time',
                  'Creator',
                  'Reviewer',
                  'Status',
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
              {pending.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-16 text-center text-zinc-500"
                  >
                    No strategies pending review.
                  </td>
                </tr>
              ) : (
                pending.map((strategy) => (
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
                    <td className="max-w-[160px] truncate px-4 py-3 text-zinc-400">
                      {strategy.projectName}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-300">
                      {strategy.country}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-400">
                      {formatDate(strategy.startTime)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-300">
                      {strategy.creator}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-300">
                      {strategy.reviewer || '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={strategy.status} />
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
