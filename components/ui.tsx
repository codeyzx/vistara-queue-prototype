import { HTMLAttributes, ReactNode } from "react";
import { PaymentStatus, paymentLabels, QueueStatus, statusLabels } from "@/lib/queue";

export type ToastMessage = {
  id: string;
  title: string;
  body?: string;
  tone?: "success" | "warning" | "danger" | "info";
};

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function StatusBadge({ status }: { status: QueueStatus }) {
  const tone: Record<QueueStatus, string> = {
    waiting: "steel",
    called: "amber",
    in_session: "mint",
    completed: "green",
    no_show: "coral",
    cancelled: "dark",
    moved_to_back: "amber",
  };
  return <Badge tone={tone[status]}>{statusLabels[status]}</Badge>;
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Badge tone={status === "paid" ? "green" : "amber"}>{paymentLabels[status]}</Badge>;
}

export function Shell({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return <main className={compact ? "shell shell-compact" : "shell"}>{children}</main>;
}

export function Card({ children, className = "", ...props }: { children: ReactNode; className?: string } & HTMLAttributes<HTMLElement>) {
  return (
    <section className={`card ${className}`} {...props}>
      {children}
    </section>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      <p>{body}</p>
    </div>
  );
}

export function ToastStack({ toasts, onDismiss }: { toasts: ToastMessage[]; onDismiss?: (id: string) => void }) {
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div className={`toast toast-${toast.tone ?? "info"}`} key={toast.id} role="status">
          <div>
            <strong>{toast.title}</strong>
            {toast.body ? <p>{toast.body}</p> : null}
          </div>
          {onDismiss ? (
            <button className="toast-close" type="button" onClick={() => onDismiss(toast.id)} aria-label="Tutup notifikasi">
              x
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
