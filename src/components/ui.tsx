/* Componentes de interface Honra (Design System v2.0): botões, campos, cartões e estados. */
import { forwardRef, useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Link } from "react-router";
import { CircleAlert, LoaderCircle, X } from "lucide-react";

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover shadow-sm",
  secondary: "bg-primary-soft text-primary hover:bg-card-2",
  outline: "border border-line-strong text-ink hover:bg-card-2",
  ghost: "text-ink hover:bg-card-2",
  danger: "bg-danger text-white hover:opacity-90",
};
const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-4 min-h-11 font-medium text-[0.95rem] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed select-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  block?: boolean;
  size?: "md" | "sm";
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", loading, block, size = "md", className, children, disabled, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(base, variants[variant], block && "w-full", size === "sm" && "px-3 text-sm", className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
});

export function ButtonLink({ to, variant = "primary", className, children, block }: { to: string; variant?: Variant; className?: string; children: ReactNode; block?: boolean }) {
  const cls = cx(base, variants[variant], block && "w-full", className);
  if (to.startsWith("/#") || to.startsWith("http")) return <a href={to} className={cls}>{children}</a>;
  return <Link to={to} className={cls}>{children}</Link>;
}

export function IconButton({ label, children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type="button" aria-label={label} title={label} className={cx("inline-grid size-11 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-card-2", className)} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Campos ---------- */
interface FieldProps {
  label: string;
  hint?: string;
  error?: string | null;
  children: (props: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean }) => ReactNode;
  optional?: boolean;
}
export function Field({ label, hint, error, children, optional }: FieldProps) {
  const id = useId();
  const hintId = hint ? id + "-hint" : undefined;
  const errId = error ? id + "-err" : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label} {optional && <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {hint && !error && <p id={hintId} className="text-sm text-muted">{hint}</p>}
      {error && (
        <p id={errId} className="flex items-center gap-1.5 text-sm text-danger" role="alert">
          <CircleAlert className="size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-line-strong bg-card px-3.5 min-h-12 text-ink placeholder:text-muted transition-colors focus:border-primary aria-[invalid=true]:border-danger";
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...rest }, ref) {
  return <input ref={ref} className={cx(inputCls, className)} {...rest} />;
});
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  return <textarea ref={ref} className={cx(inputCls, "min-h-28 py-3 leading-relaxed", className)} {...rest} />;
});
/** Lista suspensa no padrão da marca: o <select> nativo continua (formulários e acessibilidade),
 *  mas a abertura usa a lista própria do guia (folha inferior no celular, menu no desktop). */
export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  const ref = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const el = ref.current as (HTMLSelectElement & { _sync?: () => void }) | null;
    if (!el) return;
    if (!el.dataset.enh) window.HonraDD?.enhance(el.parentElement!);
    el._sync?.(); // valor ou opções mudaram pelo React (ex.: "Limpar filtros", categorias carregadas)
  });
  return (
    <div className={cx("dd grow h-dd", rest.value ? "on" : "", className)}>
      <select ref={ref} className={cx("select", inputCls)} {...rest}>
        {children}
      </select>
    </div>
  );
}

export function Switch({ checked, onChange, label, description, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean }) {
  const id = useId();
  return (
    <div className="flex min-h-14 items-center justify-between gap-4 py-2">
      <label htmlFor={id} className="flex flex-col">
        <span className="font-medium text-ink">{label}</span>
        {description && <span className="text-sm text-muted">{description}</span>}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cx("relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors disabled:opacity-50", checked ? "bg-primary" : "bg-line-strong")}
      >
        <span className={cx("inline-block size-6 rounded-full bg-white shadow transition-transform", checked ? "translate-x-7" : "translate-x-1")} />
      </button>
    </div>
  );
}

export function Checkbox({ checked, onChange, children, required }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; required?: boolean }) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input id={id} type="checkbox" checked={checked} required={required} onChange={e => onChange(e.target.checked)} className="mt-0.5 size-6 shrink-0 accent-[var(--color-action)]" />
      <label htmlFor={id} className="text-sm leading-relaxed text-ink">{children}</label>
    </div>
  );
}

/* ---------- Superfícies ---------- */
export function Card({ className, children, as: As = "section" }: { className?: string; children: ReactNode; as?: "section" | "div" | "article" | "li" }) {
  return <As className={cx("h-card p-4 sm:p-5", className)}>{children}</As>;
}

export function SectionTitle({ children, action, id }: { children: ReactNode; action?: ReactNode; id?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <h2 id={id} className="text-xl sm:text-[1.4rem]">{children}</h2>
      {action}
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead, action }: { eyebrow?: string; title: string; lead?: ReactNode; action?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="h-eyebrow mb-2.5">{eyebrow}</p>}
        <h1 tabIndex={-1} className="h-title outline-none">{title}</h1>
        {lead && <p className="h-lede mt-2 max-w-[60ch]">{lead}</p>}
      </div>
      {action}
    </header>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "primary" | "ok" | "warn" | "danger" }) {
  const tones = {
    neutral: "bg-card-2 text-muted",
    primary: "bg-primary-soft text-primary",
    ok: "bg-[color-mix(in_srgb,var(--color-success)_15%,transparent)] text-ok",
    warn: "bg-[color-mix(in_srgb,var(--color-warning)_18%,transparent)] text-ink",
    danger: "bg-[color-mix(in_srgb,var(--color-error)_15%,transparent)] text-danger",
  };
  return <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone])}>{children}</span>;
}

export function Progress({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-card-2" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-sage transition-[width] duration-300" style={{ width: `${v}%` }} />
      </div>
      <span className="w-10 text-right text-xs tabular-nums text-muted">{v}%</span>
    </div>
  );
}

export function Avatar({ name, url, size = 40 }: { name: string; url?: string | null; size?: number }) {
  const ini = (name || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  return url ? (
    <img src={url} alt="" width={size} height={size} loading="lazy" decoding="async" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden className="inline-grid shrink-0 place-items-center rounded-full bg-forest font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {ini}
    </span>
  );
}

/* ---------- Estados ---------- */
export function Spinner({ label = "Carregando" }: { label?: string }) {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-muted">
      <LoaderCircle className="size-5 animate-spin" aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50dvh] place-items-center">
      <Spinner label="Carregando a página" />
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx("animate-pulse rounded-lg bg-card-2", className)} />;
}

export function SkeletonList({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Carregando">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-20 w-full" />
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, children, action }: { icon?: ReactNode; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center">
      {icon && <div className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">{icon}</div>}
      <h3 className="text-lg">{title}</h3>
      {children && <p className="max-w-[44ch] text-sm text-muted">{children}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-danger bg-[color-mix(in_srgb,var(--color-error)_8%,transparent)] p-4">
      <p className="flex items-center gap-2 text-ink">
        <CircleAlert className="size-5 shrink-0 text-danger" aria-hidden /> {message}
      </p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Tentar de novo
        </Button>
      )}
    </div>
  );
}

/* ---------- Diálogo (modal acessível com <dialog>) ---------- */
export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal?.();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onClose={onClose}
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      onClick={e => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto max-h-[min(90dvh,760px)] w-[min(560px,calc(100vw-24px))] rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      {open && (
        <div className="flex max-h-[min(90dvh,760px)] flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
            <h2 id={id} className="text-lg">{title}</h2>
            <IconButton label="Fechar" onClick={onClose}>
              <X className="size-5" aria-hidden />
            </IconButton>
          </div>
          <div className="overflow-y-auto px-5 py-4">{children}</div>
          {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

/* ---------- Abas ---------- */
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: Array<{ id: T; label: string; count?: number }>; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      {tabs.map(t => (
        <button
          key={t.id}
          role="tab"
          type="button"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={cx(
            "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
            value === t.id ? "border-primary bg-primary text-on-primary" : "border-line-strong text-ink hover:bg-card-2",
          )}
        >
          {t.label}
          {t.count !== undefined && <span className="ml-1.5 opacity-75">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
