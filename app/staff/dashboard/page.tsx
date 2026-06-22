"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Clock, RotateCcw, Settings, UserPlus } from "lucide-react";
import { Badge, Card, EmptyState, PaymentBadge, Shell, StatusBadge, ToastStack } from "@/components/ui";
import {
  activeStatuses,
  averageSessionMinutes,
  formatClock,
  minutesUntil,
  orderedEntries,
  QueueEntry,
  QueueStatus,
  statusLabels,
} from "@/lib/queue";
import { useToasts } from "@/lib/use-toasts";
import { useQueueStore } from "@/lib/use-queue-store";

const riskyActions = new Set(["skip", "cancel", "terminate", "move_back"]);

function useStaffAuth() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    setAllowed(window.localStorage.getItem("vistara-staff-auth") === "true");
  }, []);
  return allowed;
}

export default function StaffDashboardPage() {
  const auth = useStaffAuth();
  const { state, hydrated, applyAction, updatePayment, reset } = useQueueStore();
  const { toasts, pushToast, dismissToast } = useToasts();
  const entries = useMemo(() => orderedEntries(state.queueEntries), [state.queueEntries]);
  const activeCount = entries.filter((entry) => activeStatuses.includes(entry.queueStatus)).length;
  const currentSession = entries.find((entry) => entry.queueStatus === "in_session");
  const queueTone = activeCount > state.settings.longQueueThreshold ? "coral" : activeCount <= state.settings.shortQueueThreshold ? "mint" : "amber";

  if (auth === null || !hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat data dashboard staf...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  if (auth === false) {
    return (
      <Shell compact>
        <EmptyState title="Perlu login staf" body="Masuk dulu untuk membuka dashboard operasional." />
        <Link className="button" href="/staff/login">
          Login Staf
        </Link>
      </Shell>
    );
  }

  const counts = {
    total: entries.length,
    active: activeCount,
    called: entries.filter((entry) => entry.queueStatus === "called").length,
    inSession: entries.filter((entry) => entry.queueStatus === "in_session").length,
    completed: entries.filter((entry) => entry.queueStatus === "completed").length,
    noShow: entries.filter((entry) => entry.queueStatus === "no_show").length,
    cancelled: entries.filter((entry) => entry.queueStatus === "cancelled").length,
    avg: averageSessionMinutes(entries),
  };

  return (
    <Shell>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Dashboard Staf</span>
          <h1>{state.eventName}</h1>
          <p>Aksi utama tersedia langsung dari daftar antrean.</p>
        </div>
        <nav className="nav">
          <Link className="button secondary" href="/staff/register">
            <UserPlus size={16} /> Daftar Manual
          </Link>
          <Link className="button secondary" href="/admin/settings">
            <Settings size={16} /> Settings
          </Link>
          <button
            className="ghost"
            onClick={() => {
              reset();
              pushToast({ title: "Demo direset", body: "Data antrean kembali ke kondisi awal.", tone: "info" });
            }}
          >
            <RotateCcw size={16} /> Reset Demo
          </button>
        </nav>
      </header>

      <div className="grid grid-4">
        <Summary label="Total pelanggan" value={counts.total} />
        <Summary label="Antrean aktif" value={counts.active} />
        <Summary label="Sedang dipanggil" value={counts.called} />
        <Summary label="Dalam sesi" value={counts.inSession} />
        <Summary label="Selesai" value={counts.completed} />
        <Summary label="Tidak datang" value={counts.noShow} />
        <Summary label="Dibatalkan" value={counts.cancelled} />
        <Summary label="Rata-rata sesi" value={`${counts.avg}m`} />
      </div>

      <div className="split" style={{ marginTop: 16 }}>
        <div className="grid">
          <Card className="queue-condition">
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <Badge tone={queueTone}>{activeCount > state.settings.longQueueThreshold ? "Antrean panjang" : activeCount <= state.settings.shortQueueThreshold ? "Antrean pendek" : "Antrean stabil"}</Badge>
              <span className="muted">Durasi sesi {state.settings.defaultSessionDurationMinutes} menit</span>
            </div>
            <p>
              {activeCount > state.settings.longQueueThreshold
                ? `Jika pelanggan terlambat lebih dari ${state.settings.lateToleranceMinutes} menit, pertimbangkan skip atau terminate.`
                : "Pelanggan terlambat dapat dipindahkan ke belakang jika masih memungkinkan."}
            </p>
          </Card>

          <Card>
            <h2>Current session</h2>
            {currentSession ? (
              <div className="grid grid-3">
                <div>
                  <p className="muted">Nomor</p>
                  <h3>{currentSession.queueNumber}</h3>
                </div>
                <div>
                  <p className="muted">Nama</p>
                  <h3>{currentSession.customer.name}</h3>
                </div>
                <div>
                  <p className="muted">Mulai</p>
                  <h3>{formatClock(currentSession.sessionStartedAt)}</h3>
                </div>
                <PaymentBadge status={currentSession.paymentStatus} />
                <button
                  onClick={() => {
                    applyAction(currentSession.id, "finish");
                    pushToast({ title: `${currentSession.queueNumber} selesai`, body: "Sesi ditutup dan estimasi pelanggan lain diperbarui.", tone: "success" });
                  }}
                >
                  <Check size={16} /> Selesai Sesi
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    applyAction(currentSession.id, "delay");
                    pushToast({ title: "Delay dicatat", body: `${currentSession.queueNumber} diberi catatan simulasi delay.`, tone: "warning" });
                  }}
                >
                  <Clock size={16} /> Simulasikan Delay
                </button>
              </div>
            ) : (
              <EmptyState title="Belum ada sesi aktif" body="Panggil pelanggan lalu mulai sesi dari tabel antrean." />
            )}
          </Card>

        </div>

        <Card>
          <h2>Activity log</h2>
          <div className="log-list">
            {state.activityLog.map((log) => (
              <div className="log-item" key={log.id}>
                <strong>{formatClock(log.timestamp)}</strong>
                <p className="muted">{log.message}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 16 }}>
        <QueueList entries={entries} onAction={applyAction} onPayment={updatePayment} onToast={pushToast} hasActiveSession={!!currentSession} />
      </div>
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </Shell>
  );
}

function Summary({ label, value }: { label: string; value: string | number }) {
  return (
    <Card className="summary-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </Card>
  );
}

function QueueList({
  entries,
  onAction,
  onPayment,
  onToast,
  hasActiveSession,
}: {
  entries: QueueEntry[];
  onAction: (id: string, action: "call" | "start" | "finish" | "skip" | "cancel" | "terminate" | "move_back" | "delay") => void;
  onPayment: (id: string) => void;
  onToast: (toast: { title: string; body?: string; tone?: "success" | "warning" | "danger" | "info" }) => void;
  hasActiveSession: boolean;
}) {
  function run(entry: QueueEntry, action: Parameters<typeof onAction>[1], label: string) {
    if (riskyActions.has(action) && !window.confirm(`${label} pelanggan ${entry.queueNumber}? Estimasi pelanggan lain akan dihitung ulang.`)) return;
    onAction(entry.id, action);
    onToast(actionToast(entry, action));
  }

  return (
    <Card>
      <h2>Daftar antrean</h2>
      <div className="table-wrap desktop-table">
        <table>
          <thead>
            <tr>
              <th>Nomor</th>
              <th>Nama</th>
              <th>Kontak</th>
              <th>Pembayaran</th>
              <th>Status</th>
              <th>Estimasi</th>
              <th>Daftar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td><strong>{entry.queueNumber}</strong></td>
                <td>{entry.customer.name}</td>
                <td>{entry.customer.contactValue}</td>
                <td><PaymentBadge status={entry.paymentStatus} /></td>
                <td><StatusBadge status={entry.queueStatus} /></td>
                <td>{activeStatuses.includes(entry.queueStatus) ? `${minutesUntil(entry.estimatedStartAt)} menit` : "-"}</td>
                <td>{formatClock(entry.registeredAt)}</td>
                <td className="action-cell"><ActionButtons entry={entry} run={run} onPayment={onPayment} onToast={onToast} hasActiveSession={hasActiveSession} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mobile-card-list">
        {entries.map((entry) => (
          <div className="queue-card" key={entry.id}>
            <div className="queue-card-head">
              <div className="queue-card-title">
                <strong>{entry.queueNumber}</strong>
                <span>{entry.customer.name}</span>
              </div>
              <StatusBadge status={entry.queueStatus} />
            </div>
            <p className="muted">
              {entry.customer.contactValue} - {statusLabels[entry.queueStatus]} - Estimasi {activeStatuses.includes(entry.queueStatus) ? `${minutesUntil(entry.estimatedStartAt)} menit` : "-"}
            </p>
            <div className="actions">
              <PaymentBadge status={entry.paymentStatus} />
            </div>
            <ActionButtons entry={entry} run={run} onPayment={onPayment} onToast={onToast} hasActiveSession={hasActiveSession} />
          </div>
        ))}
      </div>
    </Card>
  );
}

function ActionButtons({
  entry,
  run,
  onPayment,
  onToast,
  hasActiveSession,
}: {
  entry: QueueEntry;
  run: (entry: QueueEntry, action: "call" | "start" | "finish" | "skip" | "cancel" | "terminate" | "move_back" | "delay", label: string) => void;
  onPayment: (id: string) => void;
  onToast: (toast: { title: string; body?: string; tone?: "success" | "warning" | "danger" | "info" }) => void;
  hasActiveSession: boolean;
}) {
  const actionsByStatus: Partial<Record<QueueStatus, Array<[string, Parameters<typeof run>[1], string]>>> = {
    waiting: [
      ["Panggil", "call", "Panggil"],
      ["Cancel", "cancel", "Cancel"],
      ["Pindah ke Belakang", "move_back", "Pindah ke belakang"],
    ],
    called: [
      ["Mulai Sesi", "start", "Mulai sesi"],
      ["Skip", "skip", "Skip"],
      ["Terminate", "terminate", "Terminate"],
      ["Pindah ke Belakang", "move_back", "Pindah ke belakang"],
    ],
    in_session: [["Selesai", "finish", "Selesai"]],
  };
  const actions = actionsByStatus[entry.queueStatus] ?? [];
  return (
    <div className="actions action-buttons">
      {actions.map(([label, action, confirmLabel]) => {
        const isDisabled = action === "start" && hasActiveSession;
        return (
          <button
            className={action === "skip" || action === "terminate" || action === "cancel" ? "warn" : "secondary"}
            key={action}
            onClick={() => run(entry, action, confirmLabel)}
            disabled={isDisabled}
            title={isDisabled ? "Selesaikan sesi aktif terlebih dahulu" : undefined}
            style={isDisabled ? { opacity: 0.5, cursor: "not-allowed" } : undefined}
          >
            {label}
          </button>
        );
      })}
      {activeStatuses.includes(entry.queueStatus) ? (
        <button
          className="ghost"
          onClick={() => {
            onPayment(entry.id);
            onToast({
              title: "Pembayaran diperbarui",
              body: `${entry.queueNumber} sekarang ${entry.paymentStatus === "paid" ? "Belum Bayar" : "Sudah Bayar"}.`,
              tone: "success",
            });
          }}
        >
          Ubah Pembayaran
        </button>
      ) : (
        <Badge>Detail</Badge>
      )}
    </div>
  );
}

function actionToast(entry: QueueEntry, action: "call" | "start" | "finish" | "skip" | "cancel" | "terminate" | "move_back" | "delay") {
  const messages = {
    call: { title: `${entry.queueNumber} dipanggil`, body: `${entry.customer.name} diminta menuju area photobooth.`, tone: "info" as const },
    start: { title: `${entry.queueNumber} mulai sesi`, body: "Current session dan estimasi antrean diperbarui.", tone: "success" as const },
    finish: { title: `${entry.queueNumber} selesai`, body: "Sesi ditutup dan pelanggan berikutnya maju.", tone: "success" as const },
    skip: { title: `${entry.queueNumber} di-skip`, body: "Status berubah menjadi Tidak Datang.", tone: "danger" as const },
    cancel: { title: `${entry.queueNumber} dibatalkan`, body: "Pelanggan tidak dihitung lagi dalam antrean aktif.", tone: "danger" as const },
    terminate: { title: `${entry.queueNumber} di-terminate`, body: "Antrean pelanggan dihentikan oleh staf.", tone: "danger" as const },
    move_back: { title: `${entry.queueNumber} dipindah`, body: "Pelanggan masuk ke belakang antrean aktif.", tone: "warning" as const },
    delay: { title: `${entry.queueNumber} delay`, body: "Catatan simulasi delay ditambahkan.", tone: "warning" as const },
  };
  return messages[action];
}
