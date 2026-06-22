"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bell, RefreshCw } from "lucide-react";
import { Badge, Card, EmptyState, PaymentBadge, Shell, StatusBadge } from "@/components/ui";
import { formatClock, minutesUntil, peopleAhead, statusLabels } from "@/lib/queue";
import { useQueueStore } from "@/lib/use-queue-store";

function formatCountdown(iso?: string) {
  if (!iso) return "00:00";
  const seconds = Math.max(0, Math.floor((new Date(iso).getTime() - Date.now()) / 1000));
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export default function QueueStatusClient({ queueId }: { queueId: string }) {
  const { state, hydrated, applyAction } = useQueueStore();
  const [, tick] = useState(0);
  const [toasts, setToasts] = useState<string[]>([]);
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [demoEstimatedStartAt, setDemoEstimatedStartAt] = useState<string | undefined>(undefined);
  const entry = state.queueEntries.find((item) => item.id === queueId.toLowerCase());

  useEffect(() => {
    const timer = window.setInterval(() => tick((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activeEstimatedStartAt = demoEstimatedStartAt ?? entry?.estimatedStartAt;
  const minutes = minutesUntil(activeEstimatedStartAt);
  const ahead = entry ? peopleAhead(state.queueEntries, entry.id) : 0;

  const notificationText = useMemo(() => {
    if (!entry) return "";
    if (entry.queueStatus === "called") return "Kamu sedang dipanggil. Silakan menuju area Vistara Photobooth sekarang.";
    if (entry.queueStatus === "no_show") return "Antrean kamu dilewati karena kamu tidak hadir saat dipanggil.";
    if ((entry.movedCount ?? 0) > 0 && entry.queueStatus === "waiting") return "Antrean kamu pernah dipindahkan ke belakang. Pantau kembali estimasi giliran kamu.";
    if (minutes <= state.settings.secondNotificationBeforeMinutes) return "Giliran kamu sekitar 1 sampai 2 menit lagi. Mohon bersiap di area photobooth sekarang.";
    if (minutes <= state.settings.firstNotificationBeforeMinutes) return "Giliran kamu sekitar 5 menit lagi. Segera kumpulkan temanmu dan kembali ke area Vistara Photobooth.";
    return "Kamu boleh menikmati event terlebih dahulu. Kami akan mengingatkan kamu sebelum giliran dimulai.";
  }, [entry, minutes, state.settings.firstNotificationBeforeMinutes, state.settings.secondNotificationBeforeMinutes]);

  useEffect(() => {
    if (!entry) return;
    const keyBase = `${entry.id}-${entry.queueStatus}-${minutes}`;
    let text = "";
    let key = "";
    if (entry.queueStatus === "called") {
      key = `${entry.id}-called`;
      text = "Kamu sedang dipanggil. Menuju booth sekarang.";
    } else if (minutes <= state.settings.secondNotificationBeforeMinutes) {
      key = `${entry.id}-second`;
      text = "Giliran kamu sekitar 1 sampai 2 menit lagi.";
    } else if (minutes <= state.settings.firstNotificationBeforeMinutes) {
      key = `${entry.id}-first`;
      text = "Giliran kamu sekitar 5 menit lagi.";
    }
    if (text && !sent[key]) {
      setSent((current) => ({ ...current, [key]: true, [keyBase]: true }));
      setToasts((current) => [text, ...current].slice(0, 3));
    }
  }, [entry, minutes, sent, state.settings.firstNotificationBeforeMinutes, state.settings.secondNotificationBeforeMinutes]);

  if (!hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat status antrean...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  if (!entry) {
    return (
      <Shell compact>
        <EmptyState title="Antrean tidak ditemukan" body="Periksa kembali tautan status antrean kamu." />
        <Link className="button" href="/queue/register">
          Daftar Antrean
        </Link>
      </Shell>
    );
  }

  return (
    <Shell compact>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Status Antrean</span>
          <h1>Nomor Antrean Kamu</h1>
        </div>
        <button className="secondary" onClick={() => window.location.reload()}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <Card className="ticket">
        <p style={{ color: "rgba(255,255,255,.72)", margin: 0 }}>Nomor kamu</p>
        <div className="queue-number">{entry.queueNumber}</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <StatusBadge status={entry.queueStatus} />
          {entry.movedCount && entry.movedCount > 0 ? (
            <Badge tone="amber">Dipindahkan ke Belakang ({entry.movedCount}x)</Badge>
          ) : null}
        </div>
        <p style={{ color: "rgba(255,255,255,.72)", marginTop: 16 }}>Estimasi giliran pukul {formatClock(activeEstimatedStartAt)}</p>
      </Card>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <Card className="quick-stat">
          <p className="muted">Countdown</p>
          <div className="countdown">{formatCountdown(activeEstimatedStartAt)}</div>
          <strong>{minutes} menit lagi</strong>
        </Card>
        <Card className="quick-stat">
          <p className="muted">Di depan kamu</p>
          <div className="countdown" style={{ color: "var(--steel)" }}>
            {ahead}
          </div>
          <strong>{ahead === 0 ? "Kamu berikutnya" : "pelanggan lagi"}</strong>
        </Card>
      </div>

      <Card style={{ marginTop: 16 }}>
        <div className="actions" style={{ justifyContent: "space-between" }}>
          <StatusBadge status={entry.queueStatus} />
          <PaymentBadge status={entry.paymentStatus} />
        </div>
        <h2>{statusLabels[entry.queueStatus]}</h2>
        <p>{notificationText}</p>
        <div className="notification" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <Bell size={16} /> Kumpulkan temanmu sebelum giliran. Tetap dekat dengan HP agar simulasi notifikasi terlihat.
        </div>
      </Card>

      {/* Panel Simulasi Demo */}
      <Card style={{ marginTop: 16, border: "2px dashed var(--amber)", background: "rgba(219, 131, 24, 0.05)" }}>
        <h3 style={{ color: "var(--amber)", display: "flex", alignItems: "center", gap: 8, margin: "0 0 4px" }}>
          <span>🛠️ Panel Simulasi Demo (Dosen & Penguji)</span>
        </h3>
        <p className="muted" style={{ fontSize: 13, marginTop: 4, marginBottom: 12 }}>
          Gunakan tombol di bawah untuk menguji alur dan notifikasi secara langsung tanpa menunggu waktu nyata.
        </p>
        <div className="actions" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
          <button
            className="secondary"
            onClick={() => {
              const fiveMin = new Date(Date.now() + 5 * 60_000 + 5000).toISOString();
              setDemoEstimatedStartAt(fiveMin);
            }}
          >
            Simulasi 5 Menit
          </button>
          <button
            className="secondary"
            onClick={() => {
              const twoMin = new Date(Date.now() + 2 * 60_000 + 5000).toISOString();
              setDemoEstimatedStartAt(twoMin);
            }}
          >
            Simulasi 2 Menit
          </button>
          <button
            className="secondary"
            disabled={entry.queueStatus === "called" || entry.queueStatus === "in_session" || entry.queueStatus === "completed"}
            onClick={() => applyAction(entry.id, "call")}
          >
            Simulasi Dipanggil
          </button>
          <button
            className="ghost"
            onClick={() => {
              setDemoEstimatedStartAt(undefined);
            }}
          >
            Reset Simulasi
          </button>
        </div>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <Badge tone="mint">Privasi aman</Badge>
        <p>Halaman ini hanya menampilkan status antrean kamu. Kontak pelanggan lain tidak ditampilkan.</p>
      </Card>

      {toasts.length ? (
        <div className="toast-stack">
          {toasts.map((toast, index) => (
            <div className="toast" key={`${toast}-${index}`}>
              {toast}
            </div>
          ))}
        </div>
      ) : null}
    </Shell>
  );
}
