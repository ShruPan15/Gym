"use client";

import { forwardRef, useId, useState } from "react";
import clsx from "clsx";
import { AlertCircle, Check, CheckCircle2, Eye, EyeOff, Info, Loader2, X } from "lucide-react";

const inputBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-[16px] text-navy placeholder:text-muted/70 transition focus:outline-none focus:ring-4 disabled:bg-off-white disabled:text-muted";

export function inputClass(error?: React.ReactNode) {
  return clsx(
    inputBase,
    error ? "border-danger focus:border-danger focus:ring-danger/15" : "border-navy/15 hover:border-navy/30 focus:border-orange focus:ring-orange/20",
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: React.ReactNode;
  hint?: React.ReactNode;
  optional?: boolean;
};

export const TextField = forwardRef<HTMLInputElement, FieldProps>(function TextField(
  { label, error, hint, optional, id, className, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const describedBy = [error && `${fid}-err`, hint && `${fid}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-navy">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      <input ref={ref} id={fid} aria-invalid={!!error} aria-describedby={describedBy} className={inputClass(error)} {...rest} />
      {hint && !error && <p id={`${fid}-hint`} className="mt-1.5 text-[13px] text-muted">{hint}</p>}
      <FieldError id={`${fid}-err`} error={error} />
    </div>
  );
});

export function FieldError({ id, error }: { id: string; error?: React.ReactNode }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-danger">
      <AlertCircle className="mt-px h-4 w-4 shrink-0" aria-hidden />
      {error}
    </p>
  );
}

export function PasswordField({
  label,
  error,
  rules,
  value,
  id,
  className,
  ...rest
}: FieldProps & { rules?: { label: string; test: (v: string) => boolean }[]; value: string }) {
  const [shown, setShown] = useState(false);
  const auto = useId();
  const fid = id ?? auto;
  const describedBy = [error && `${fid}-err`, rules && `${fid}-rules`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <div className="relative">
        <input
          id={fid}
          type={shown ? "text" : "password"}
          value={value}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={clsx(inputClass(error), "pr-14")}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          aria-controls={fid}
          className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-muted hover:bg-off-white hover:text-navy"
        >
          {shown ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
        </button>
      </div>
      {rules && (
        <ul id={`${fid}-rules`} className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
          {rules.map((r) => {
            const ok = r.test(value);
            return (
              <li key={r.label} className={clsx("flex items-center gap-1.5", ok ? "text-success" : "text-muted")}>
                {ok ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />}
                {r.label}
                <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
              </li>
            );
          })}
        </ul>
      )}
      <FieldError id={`${fid}-err`} error={error} />
    </div>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
  error,
  id,
}: {
  label: React.ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: React.ReactNode;
  id?: string;
}) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div>
      <label htmlFor={fid} className="flex cursor-pointer items-start gap-3 text-[15px] text-charcoal">
        <span className="relative mt-0.5 grid h-5 w-5 shrink-0 place-items-center">
          <input
            id={fid}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={!!error}
            aria-describedby={error ? `${fid}-err` : undefined}
            className={clsx(
              "peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 bg-white transition checked:border-navy checked:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
              error ? "border-danger" : "border-navy/25",
            )}
          />
          <Check className="pointer-events-none absolute h-3.5 w-3.5 text-orange opacity-0 peer-checked:opacity-100" strokeWidth={3.5} aria-hidden />
        </span>
        <span>{label}</span>
      </label>
      <FieldError id={`${fid}-err`} error={error} />
    </div>
  );
}

export function FormAlert({ tone, children, onDismiss }: { tone: "error" | "success" | "info"; children: React.ReactNode; onDismiss?: () => void }) {
  const Icon = tone === "error" ? AlertCircle : tone === "success" ? CheckCircle2 : Info;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={clsx(
        "flex items-start gap-3 rounded-xl px-4 py-3.5 text-[15px]",
        tone === "error" && "bg-[#fdecec] text-[#a11b1b]",
        tone === "success" && "bg-[#e7f6ee] text-[#0f6a3c]",
        tone === "info" && "bg-orange-50 text-navy",
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div className="flex-1">{children}</div>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Dismiss" className="-m-1 rounded p-1 opacity-70 hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function SubmitButton({ loading, children, loadingText, className }: { loading: boolean; children: React.ReactNode; loadingText: string; className?: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className={clsx(
        "inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-orange px-7 text-[15px] font-semibold text-navy shadow-[0_10px_30px_-10px_rgba(255,107,0,.7)] transition hover:bg-orange-300 active:scale-[0.99] disabled:cursor-wait disabled:opacity-80",
        className,
      )}
    >
      {loading && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
      {loading ? loadingText : children}
    </button>
  );
}

export function TextArea({
  label,
  error,
  hint,
  id,
  className,
  maxLength,
  value,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: React.ReactNode; hint?: React.ReactNode; value: string }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-navy">
        {label}
        {maxLength && <span className="text-xs font-normal text-muted" aria-live="polite">{value.length} / {maxLength}</span>}
      </label>
      <textarea
        id={fid}
        value={value}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={[error && `${fid}-err`, hint && `${fid}-hint`].filter(Boolean).join(" ") || undefined}
        className={clsx(inputClass(error), "h-auto min-h-[150px] py-3 leading-relaxed")}
        {...rest}
      />
      {hint && !error && <p id={`${fid}-hint`} className="mt-1.5 text-[13px] text-muted">{hint}</p>}
      <FieldError id={`${fid}-err`} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  error,
  id,
  className,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: React.ReactNode }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <select id={fid} aria-invalid={!!error} aria-describedby={error ? `${fid}-err` : undefined} className={clsx(inputClass(error), "pr-10")} {...rest}>
        {children}
      </select>
      <FieldError id={`${fid}-err`} error={error} />
    </div>
  );
}
