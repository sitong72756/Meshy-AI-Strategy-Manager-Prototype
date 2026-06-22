import { useEffect, useState } from 'react';
import { AlertCircle, Clock, Save, SendHorizonal } from 'lucide-react';
import {
  TARGET_AUDIENCE_OPTIONS,
  SUBSCRIPTION_OPTIONS,
  createEmptyStrategy,
  generateStrategyId,
} from '../data/constants';
import {
  fromDateTimeLocalValue,
  toDateTimeLocalValue,
} from '../utils/storage';
import {
  validateStartTime,
  validateEndTime,
  formatMinStartHint,
  getMinStartTime,
  getMinEndTime,
} from '../utils/validation';

function FormSection({ title, description, children }) {
  return (
    <section className="card-surface p-6">
      <div className="mb-5 border-b border-zinc-800 pb-4">
        <h3 className="text-base font-semibold text-zinc-50">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-zinc-400">{description}</p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function FormField({ label, required, fullWidth, helper, error, children }) {
  return (
    <div className={fullWidth ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-xs font-medium text-zinc-400">
        {label}
        {required && <span className="ml-0.5 text-indigo-400">*</span>}
      </label>
      {children}
      {helper && !error && (
        <p className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-400/90">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {helper}
        </p>
      )}
      {error && (
        <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-400">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3"
    >
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
          checked
            ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
            : 'bg-zinc-700'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span className="text-sm text-zinc-300">{label}</span>
    </button>
  );
}

export default function StrategyForm({ onSaveDraft, onSubmit, onCancel }) {
  const [form, setForm] = useState(createEmptyStrategy());
  const [toast, setToast] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const minStartLocal = toDateTimeLocalValue(getMinStartTime().toISOString());
  const minEndLocal = form.startTime
    ? toDateTimeLocalValue(getMinEndTime(form.startTime).toISOString())
    : minStartLocal;

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const updateActivity = (key, value) => {
    setForm((prev) => ({
      ...prev,
      activityForm: { ...prev.activityForm, [key]: value },
    }));
  };

  const toggleSubscription = (type) => {
    setForm((prev) => {
      const current = prev.subscriptionType ?? [];
      const next = current.includes(type)
        ? current.filter((t) => t !== type)
        : [...current, type];
      return { ...prev, subscriptionType: next };
    });
  };

  const validate = () => {
    const errors = {};
    if (!form.title.trim()) errors.title = 'Title is required.';
    if (!form.projectName.trim()) errors.projectName = 'Project name is required.';
    if (!form.country.trim()) errors.country = 'Country is required.';

    const startErr = validateStartTime(form.startTime);
    if (startErr) errors.startTime = startErr;

    const endErr = validateEndTime(form.startTime, form.endTime);
    if (endErr) errors.endTime = endErr;

    if (form.showOnAccountPage) {
      if (!form.displayTitle.trim())
        errors.displayTitle = 'Display title is required when showing on account page.';
      if (!form.displayMessage.trim())
        errors.displayMessage = 'Message is required when showing on account page.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0 ? null : Object.values(errors)[0];
  };

  const preparePayload = (status) => ({
    ...form,
    id: generateStrategyId(),
    status,
    startTime: fromDateTimeLocalValue(form.startTime),
    endTime: fromDateTimeLocalValue(form.endTime),
    activityForm: {
      type: 'Discount',
      cycle: form.activityForm?.cycle ?? 'Monthly',
      discountValue: Number(form.activityForm?.discountValue) || 0,
    },
  });

  const handleSaveDraft = () => {
    const error = validate();
    if (error) {
      setToast({ type: 'error', message: error });
      return;
    }
    onSaveDraft(preparePayload('Draft'));
  };

  const handleSubmit = () => {
    const error = validate();
    if (error) {
      setToast({ type: 'error', message: error });
      return;
    }
    onSubmit(preparePayload('Pending Review'));
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div
          className={`fixed right-4 top-20 z-50 rounded-xl border px-4 py-3 text-sm shadow-xl transition-all ${
            toast.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          {toast.message}
        </div>
      )}

      <FormSection
        title="Strategy Details"
        description="Core information about the marketing strategy. Strategy ID is auto-generated on save."
      >
        <FormField label="Title" required error={fieldErrors.title}>
          <input
            type="text"
            className="input-field"
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="Summer Pro Sale"
          />
        </FormField>

        <FormField label="Project Name" required error={fieldErrors.projectName}>
          <input
            type="text"
            className="input-field"
            value={form.projectName}
            onChange={(e) => updateField('projectName', e.target.value)}
            placeholder="Summer Campaign 2026"
          />
        </FormField>

        <FormField label="Description" fullWidth>
          <textarea
            className="input-field min-h-[100px] resize-y"
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe the strategy..."
          />
        </FormField>

        <FormField label="Reviewer">
          <input
            type="text"
            className="input-field"
            value={form.reviewer}
            onChange={(e) => updateField('reviewer', e.target.value)}
            placeholder="Alice Chen"
          />
        </FormField>

        <FormField label="Creator">
          <input
            type="text"
            className="input-field"
            value={form.creator}
            onChange={(e) => updateField('creator', e.target.value)}
            placeholder="Bob Wang"
          />
        </FormField>

        <FormField label="Country" required error={fieldErrors.country}>
          <input
            type="text"
            className="input-field"
            value={form.country}
            onChange={(e) => updateField('country', e.target.value)}
            placeholder="US"
          />
        </FormField>

        <FormField
          label="Start Time"
          required
          helper={`请至少提前48小时设置活动开始时间 — Earliest: ${formatMinStartHint()}`}
          error={fieldErrors.startTime}
        >
          <input
            type="datetime-local"
            className="input-field"
            value={toDateTimeLocalValue(form.startTime)}
            min={minStartLocal}
            onChange={(e) => updateField('startTime', e.target.value)}
          />
        </FormField>

        <FormField
          label="End Time"
          required
          helper="Must be at least 1 hour after the start time."
          error={fieldErrors.endTime}
        >
          <input
            type="datetime-local"
            className="input-field"
            value={toDateTimeLocalValue(form.endTime)}
            min={minEndLocal}
            onChange={(e) => updateField('endTime', e.target.value)}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Target Users"
        description="Define who this strategy applies to."
      >
        <FormField label="Target Audience">
          <div className="flex gap-4 pt-1">
            {TARGET_AUDIENCE_OPTIONS.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="targetAudience"
                  checked={form.targetAudience === option}
                  onChange={() => updateField('targetAudience', option)}
                  className="h-4 w-4 border-zinc-600 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/50"
                />
                <span className="text-sm text-zinc-300">{option}</span>
              </label>
            ))}
          </div>
        </FormField>

        <FormField label="Subscription Type">
          <div className="flex flex-wrap gap-3 pt-1">
            {SUBSCRIPTION_OPTIONS.map((type) => (
              <label
                key={type}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 transition-all duration-200 ${
                  form.subscriptionType?.includes(type)
                    ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-300'
                    : 'border-zinc-700 bg-zinc-800/30 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                <input
                  type="checkbox"
                  checked={form.subscriptionType?.includes(type)}
                  onChange={() => toggleSubscription(type)}
                  className="h-4 w-4 rounded border-zinc-600 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/50"
                />
                <span className="text-sm">{type}</span>
              </label>
            ))}
          </div>
        </FormField>
      </FormSection>

      <FormSection
        title="Display Settings"
        description="Configure how the strategy appears to users."
      >
        <FormField label="RSVP Required">
          <Toggle
            checked={form.requireRSVP}
            onChange={(v) => updateField('requireRSVP', v)}
            label={form.requireRSVP ? 'Yes' : 'No'}
          />
        </FormField>

        <FormField label="Show on Account Page">
          <Toggle
            checked={form.showOnAccountPage}
            onChange={(v) => updateField('showOnAccountPage', v)}
            label={form.showOnAccountPage ? 'Yes' : 'No'}
          />
        </FormField>

        <FormField
          label="Display Title"
          required={form.showOnAccountPage}
          fullWidth
          error={fieldErrors.displayTitle}
        >
          <input
            type="text"
            className="input-field disabled:cursor-not-allowed disabled:opacity-40"
            value={form.displayTitle}
            onChange={(e) => updateField('displayTitle', e.target.value)}
            disabled={!form.showOnAccountPage}
            placeholder="Upgrade to Pro Now!"
          />
        </FormField>

        <FormField
          label="Message"
          required={form.showOnAccountPage}
          fullWidth
          error={fieldErrors.displayMessage}
        >
          <textarea
            className="input-field min-h-[80px] resize-y disabled:cursor-not-allowed disabled:opacity-40"
            value={form.displayMessage}
            onChange={(e) => updateField('displayMessage', e.target.value)}
            disabled={!form.showOnAccountPage}
            placeholder="Enjoy 50% off for the first month."
          />
        </FormField>

        <FormField label="URL" fullWidth>
          <input
            type="url"
            className="input-field"
            value={form.url}
            onChange={(e) => updateField('url', e.target.value)}
            placeholder="https://meshy.ai/pricing"
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Activity Form"
        description="Configure the discount activity parameters."
      >
        <FormField label="Form Type">
          <input
            type="text"
            className="input-field cursor-not-allowed opacity-60"
            value="费用打折 (Discount)"
            readOnly
          />
        </FormField>

        <FormField label="Discount Cycle">
          <div className="flex gap-4 pt-1">
            {['Monthly', 'Yearly'].map((cycle) => (
              <label
                key={cycle}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="cycle"
                  checked={form.activityForm?.cycle === cycle}
                  onChange={() => updateActivity('cycle', cycle)}
                  className="h-4 w-4 border-zinc-600 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/50"
                />
                <span className="text-sm text-zinc-300">
                  {cycle === 'Monthly' ? 'Monthly / 按月' : 'Yearly / 按年'}
                </span>
              </label>
            ))}
          </div>
        </FormField>

        <FormField label="Discount Value (%)">
          <input
            type="number"
            min="0"
            max="100"
            className="input-field"
            value={form.activityForm?.discountValue ?? 0}
            onChange={(e) => updateActivity('discountValue', e.target.value)}
            placeholder="50"
          />
        </FormField>
      </FormSection>

      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/95 px-6 py-4 shadow-xl backdrop-blur-md">
        <p className="text-xs text-zinc-500">
          Strategy ID will be auto-generated on save
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="btn-secondary"
          >
            <Save className="mr-1.5 h-4 w-4" />
            Save as Draft
          </button>
          <button type="button" onClick={handleSubmit} className="btn-primary">
            <SendHorizonal className="mr-1.5 h-4 w-4" />
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
