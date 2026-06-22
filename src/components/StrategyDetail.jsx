import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { formatDateTime } from '../utils/storage';
import StatusBadge from './StatusBadge';

function DetailRow({ label, value, fullWidth }) {
  return (
    <div className={fullWidth ? 'sm:col-span-2' : ''}>
      <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-zinc-200">{value ?? '—'}</dd>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="card-surface p-6">
      <h3 className="mb-5 border-b border-zinc-800 pb-3 text-base font-semibold text-zinc-50">
        {title}
      </h3>
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

export default function StrategyDetail({
  strategy,
  onBack,
  onApprove,
  onDeny,
}) {
  if (!strategy) {
    return (
      <div className="card-surface p-12 text-center">
        <p className="text-zinc-400">Strategy not found.</p>
        <button type="button" onClick={onBack} className="btn-primary mt-4">
          Back
        </button>
      </div>
    );
  }

  const isPendingReview = strategy.status === 'Pending Review';

  return (
    <div className="space-y-6">
      <div className="card-surface flex flex-wrap items-start justify-between gap-4 p-6">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-indigo-400">
              {strategy.id}
            </span>
            <StatusBadge status={strategy.status} />
          </div>
          <h2 className="text-2xl font-semibold text-zinc-50">
            {strategy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {strategy.description || 'No description provided.'}
          </p>
        </div>
        {!isPendingReview && (
          <button type="button" onClick={onBack} className="btn-secondary">
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back
          </button>
        )}
      </div>

      <DetailSection title="Strategy Details">
        <DetailRow label="Project Name" value={strategy.projectName} />
        <DetailRow label="Country" value={strategy.country} />
        <DetailRow label="Reviewer" value={strategy.reviewer} />
        <DetailRow label="Creator" value={strategy.creator} />
        <DetailRow
          label="Start Time"
          value={formatDateTime(strategy.startTime)}
        />
        <DetailRow label="End Time" value={formatDateTime(strategy.endTime)} />
      </DetailSection>

      <DetailSection title="Target Users">
        <DetailRow label="Target Audience" value={strategy.targetAudience} />
        <DetailRow
          label="Subscription Type"
          value={strategy.subscriptionType?.join(', ') || '—'}
        />
      </DetailSection>

      <DetailSection title="Display Settings">
        <DetailRow
          label="RSVP Required"
          value={strategy.requireRSVP ? 'Yes' : 'No'}
        />
        <DetailRow
          label="Show on Account Page"
          value={strategy.showOnAccountPage ? 'Yes' : 'No'}
        />
        <DetailRow label="Display Title" value={strategy.displayTitle} />
        <DetailRow label="Message" value={strategy.displayMessage} fullWidth />
        <DetailRow
          label="URL"
          value={
            strategy.url ? (
              <a
                href={strategy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 transition-colors hover:text-indigo-300"
              >
                {strategy.url}
              </a>
            ) : (
              '—'
            )
          }
          fullWidth
        />
      </DetailSection>

      <DetailSection title="Activity Form">
        <DetailRow label="Form Type" value="费用打折 (Discount)" />
        <DetailRow
          label="Discount Cycle"
          value={
            strategy.activityForm?.cycle === 'Yearly'
              ? 'Yearly / 按年'
              : 'Monthly / 按月'
          }
        />
        <DetailRow
          label="Discount Value"
          value={
            strategy.activityForm?.discountValue != null
              ? `${strategy.activityForm.discountValue}%`
              : '—'
          }
        />
      </DetailSection>

      {isPendingReview ? (
        <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-6">
          <p className="text-sm text-zinc-400">
            This strategy is awaiting approval. Approve to set status to{' '}
            <span className="text-emerald-400">Running</span>, or deny to mark
            as <span className="text-red-400">Canceled strategy</span>.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onBack} className="btn-secondary">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => onDeny(strategy.id)}
              className="inline-flex items-center justify-center rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition-all duration-200 hover:border-red-500/60 hover:bg-red-500/20"
            >
              <XCircle className="mr-1.5 h-4 w-4" />
              Deny
            </button>
            <button
              type="button"
              onClick={() => onApprove(strategy.id)}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:from-emerald-400 hover:to-teal-400"
            >
              <CheckCircle className="mr-1.5 h-4 w-4" />
              Approve
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
