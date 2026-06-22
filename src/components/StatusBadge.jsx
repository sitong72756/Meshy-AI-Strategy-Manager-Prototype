const STATUS_STYLES = {
  Draft: 'bg-zinc-700/50 text-zinc-300 border-zinc-600',
  'Pending Review': 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  Running: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  Expired: 'bg-zinc-700/50 text-zinc-400 border-zinc-600',
  'Canceled strategy': 'bg-red-500/10 text-red-400 border-red-500/30',
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.Draft;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      {status}
    </span>
  );
}
