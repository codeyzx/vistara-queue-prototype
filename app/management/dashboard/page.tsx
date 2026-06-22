"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Settings } from "lucide-react";
import { Badge, Card, EmptyState, PaymentBadge, Shell, StatusBadge } from "@/components/ui";
import { averageSessionMinutes, formatClock, orderedEntries, QueueStatus, statusLabels } from "@/lib/queue";
import { useQueueStore } from "@/lib/use-queue-store";

function useStaffAuth() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    setAllowed(window.localStorage.getItem("vistara-staff-auth") === "true");
  }, []);
  return allowed;
}

export default function ManagementDashboardPage() {
  const auth = useStaffAuth();
  const { state, hydrated } = useQueueStore();

  if (auth === null || !hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat data manajemen antrean...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  if (auth === false) {
    return (
      <Shell compact>
        <EmptyState title="Perlu login staf" body="Masuk dulu untuk membuka dashboard manajemen." />
        <Link className="button" href="/staff/login">
          Login Staf
        </Link>
      </Shell>
    );
  }

  const entries = orderedEntries(state.queueEntries);
  const completed = entries.filter((entry) => entry.queueStatus === "completed").length;
  const noShow = entries.filter((entry) => entry.queueStatus === "no_show").length;
  const cancelled = entries.filter((entry) => entry.queueStatus === "cancelled").length;
  const late = entries.filter((entry) => (entry.movedCount ?? 0) > 0 || entry.queueStatus === "no_show").length;
  const avgWait = Math.round(
    entries.reduce((sum, entry) => sum + Math.max(0, new Date(entry.estimatedStartAt ?? entry.registeredAt).getTime() - new Date(entry.registeredAt).getTime()) / 60_000, 0) /
      Math.max(1, entries.length),
  );
  const effectiveness = Math.max(62, Math.round(((completed + entries.filter((entry) => entry.queueStatus === "in_session").length) / Math.max(1, entries.length)) * 100));
  const statusCounts: Array<[QueueStatus, number]> = [
    ["completed", completed],
    ["no_show", noShow],
    ["cancelled", cancelled],
    ["waiting", entries.filter((entry) => entry.queueStatus === "waiting").length],
    ["called", entries.filter((entry) => entry.queueStatus === "called").length],
    ["in_session", entries.filter((entry) => entry.queueStatus === "in_session").length],
  ];

  return (
    <Shell>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Management</span>
          <h1>Laporan antrean event.</h1>
          <p>Ringkasan operasional, status akhir, dan riwayat pelanggan.</p>
        </div>
        <nav className="nav">
          <button className="secondary" onClick={() => alert("Export dummy berhasil disimulasikan.")}>
            <Download size={16} /> Export Dummy
          </button>
          <Link className="button secondary" href="/admin/settings">
            <Settings size={16} /> Settings
          </Link>
        </nav>
      </header>

      <div className="grid grid-4">
        <Metric label="Total pelanggan" value={entries.length} />
        <Metric label="Selesai" value={completed} />
        <Metric label="Tidak datang" value={noShow} />
        <Metric label="Dibatalkan" value={cancelled} />
        <Metric label="Terlambat" value={late} />
        <Metric label="Rata-rata sesi" value={`${averageSessionMinutes(entries)}m`} />
        <Metric label="Rata-rata tunggu" value={`${avgWait}m`} />
        <Metric label="Efektivitas notifikasi" value={`${effectiveness}%`} />
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <Card>
          <h2>Status akhir pelanggan</h2>
          <div className="grid">
            {statusCounts.map(([status, count]) => (
              <div key={status}>
                <div className="actions" style={{ justifyContent: "space-between" }}>
                  <span>{statusLabels[status]}</span>
                  <strong>{count}</strong>
                </div>
                <div className="bar">
                  <span style={{ width: `${Math.min(100, (count / Math.max(1, entries.length)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2>Simulasi insight</h2>
          <div className="grid">
            <div className="notification">Notifikasi pertama membantu pelanggan berkelompok kembali lebih awal.</div>
            <div className="notification">Antrean aktif mengikuti durasi sesi {state.settings.defaultSessionDurationMinutes} menit.</div>
            <Badge tone={effectiveness >= 75 ? "green" : "amber"}>Efektivitas {effectiveness}%</Badge>
          </div>
        </Card>
      </div>

      <Card style={{ marginTop: 16 }}>
        <h2>Riwayat antrean</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nomor</th>
                <th>Nama</th>
                <th>Kontak</th>
                <th>Daftar</th>
                <th>Estimasi mulai</th>
                <th>Dipanggil</th>
                <th>Hadir</th>
                <th>Mulai</th>
                <th>Selesai</th>
                <th>Pembayaran</th>
                <th>Status akhir</th>
                <th>Keterlambatan</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td><strong>{entry.queueNumber}</strong></td>
                  <td>{entry.customer.name}</td>
                  <td>{entry.customer.contactValue}</td>
                  <td>{formatClock(entry.registeredAt)}</td>
                  <td>{formatClock(entry.estimatedStartAt)}</td>
                  <td>{formatClock(entry.calledAt)}</td>
                  <td>{formatClock(entry.arrivedAt)}</td>
                  <td>{formatClock(entry.sessionStartedAt)}</td>
                  <td>{formatClock(entry.sessionEndedAt)}</td>
                  <td><PaymentBadge status={entry.paymentStatus} /></td>
                  <td><StatusBadge status={entry.queueStatus} /></td>
                  <td>{(entry.movedCount ?? 0) > 0 || entry.queueStatus === "no_show" ? "Terlambat" : "Tepat waktu"}</td>
                  <td>{entry.staffNotes ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Shell>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <Card className="summary-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </Card>
  );
}
