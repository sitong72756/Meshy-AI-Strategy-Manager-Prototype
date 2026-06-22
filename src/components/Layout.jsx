import { Zap, Home } from 'lucide-react';

export default function Layout({
  children,
  title,
  subtitle,
  actions,
  onHome,
  showHome = true,
}) {
  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onHome}
            className="flex items-center gap-3 rounded-lg transition-opacity hover:opacity-80"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
              <Zap className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-semibold tracking-tight text-zinc-50">
                Meshy AI
              </h1>
              <p className="text-xs text-zinc-500">Strategy Manager</p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            {showHome && onHome && (
              <button
                type="button"
                onClick={onHome}
                className="btn-secondary hidden sm:inline-flex"
              >
                <Home className="mr-1.5 h-4 w-4" />
                Home
              </button>
            )}
            {actions}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-8">
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
