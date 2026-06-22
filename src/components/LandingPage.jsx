import { FilePlus, Search, ClipboardCheck, ArrowRight } from 'lucide-react';

const ENTRIES = [
  {
    id: 'create',
    title: 'Create a New Strategy',
    description: 'Configure a marketing strategy with targeting, display settings, and discount rules.',
    icon: FilePlus,
    gradient: 'from-indigo-500/20 to-purple-500/20',
    iconBg: 'from-indigo-500 to-purple-600',
  },
  {
    id: 'search',
    title: 'Search for Existing Strategy',
    description: 'Filter and browse all strategies — Running, Draft, Pending Review, and more.',
    icon: Search,
    gradient: 'from-violet-500/20 to-indigo-500/20',
    iconBg: 'from-violet-500 to-indigo-600',
  },
  {
    id: 'approve',
    title: 'Approve a Draft Strategy',
    description: 'Review strategies awaiting approval and approve or deny submissions.',
    icon: ClipboardCheck,
    gradient: 'from-purple-500/20 to-pink-500/20',
    iconBg: 'from-purple-500 to-pink-600',
  },
];

export default function LandingPage({ onNavigate, pendingCount }) {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          Operations Strategy Hub
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-zinc-400">
          Configure, search, and approve marketing strategies for the Meshy AI platform.
        </p>
      </div>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
        {ENTRIES.map((entry) => {
          const Icon = entry.icon;
          const showBadge = entry.id === 'approve' && pendingCount > 0;

          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => onNavigate(entry.id)}
              className={`group relative flex flex-col items-start rounded-2xl border border-zinc-800 bg-gradient-to-br ${entry.gradient} bg-zinc-900 p-8 text-left shadow-inner shadow-black/20 transition-all duration-300 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10`}
            >
              {showBadge && (
                <span className="absolute right-4 top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-zinc-950">
                  {pendingCount}
                </span>
              )}

              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${entry.iconBg} shadow-lg shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-7 w-7 text-white" strokeWidth={1.75} />
              </div>

              <h3 className="text-lg font-semibold text-zinc-50">{entry.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                {entry.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors group-hover:text-indigo-300">
                Get started
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
