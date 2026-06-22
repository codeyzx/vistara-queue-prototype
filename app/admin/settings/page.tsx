"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Save } from "lucide-react";
import { Card, EmptyState, Field, Shell, ToastStack } from "@/components/ui";
import { QueueSettings } from "@/lib/queue";
import { useToasts } from "@/lib/use-toasts";
import { useQueueStore } from "@/lib/use-queue-store";

function useStaffAuth() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    setAllowed(window.localStorage.getItem("vistara-staff-auth") === "true");
  }, []);
  return allowed;
}

export default function SettingsPage() {
  const auth = useStaffAuth();
  const { state, hydrated, saveSettings } = useQueueStore();
  const { toasts, pushToast, dismissToast } = useToasts();
  const [form, setForm] = useState<QueueSettings>(state.settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => setForm(state.settings), [state.settings]);

  if (auth === null || !hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat settings antrean...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  if (auth === false) {
    return (
      <Shell compact>
        <EmptyState title="Perlu login staf" body="Masuk dulu untuk membuka konfigurasi parameter antrean." />
        <Link className="button" href="/staff/login">
          Login Staf
        </Link>
      </Shell>
    );
  }

  function update<K extends keyof QueueSettings>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: Math.max(1, Number(value)) }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    saveSettings(form);
    pushToast({ title: "Settings tersimpan", body: "Estimasi antrean dihitung ulang dengan parameter baru.", tone: "success" });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  return (
    <Shell compact>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Settings</span>
          <h1>Atur parameter antrean.</h1>
          <p>Perubahan durasi dan threshold langsung memengaruhi estimasi serta indikator staf.</p>
        </div>
        <nav className="nav">
          <Link className="button secondary" href="/staff/dashboard">Dashboard Staf</Link>
          <Link className="button secondary" href="/management/dashboard">Management</Link>
        </nav>
      </header>
      <Card>
        <form className="form-stack" onSubmit={submit}>
          <Field label="Durasi sesi default (menit)">
            <input type="number" min={1} value={form.defaultSessionDurationMinutes} onChange={(event) => update("defaultSessionDurationMinutes", event.target.value)} />
          </Field>
          <Field label="Notifikasi pertama sebelum giliran (menit)">
            <input type="number" min={1} value={form.firstNotificationBeforeMinutes} onChange={(event) => update("firstNotificationBeforeMinutes", event.target.value)} />
          </Field>
          <Field label="Notifikasi kedua sebelum giliran (menit)">
            <input type="number" min={1} value={form.secondNotificationBeforeMinutes} onChange={(event) => update("secondNotificationBeforeMinutes", event.target.value)} />
          </Field>
          <Field label="Toleransi terlambat (menit)">
            <input type="number" min={1} value={form.lateToleranceMinutes} onChange={(event) => update("lateToleranceMinutes", event.target.value)} />
          </Field>
          <Field label="Batas antrean panjang (lebih dari)">
            <input type="number" min={1} value={form.longQueueThreshold} onChange={(event) => update("longQueueThreshold", event.target.value)} />
          </Field>
          <Field label="Batas antrean pendek (kurang dari atau sama dengan)">
            <input type="number" min={1} value={form.shortQueueThreshold} onChange={(event) => update("shortQueueThreshold", event.target.value)} />
          </Field>
          {saved ? <p className="notification">Settings tersimpan. Estimasi antrean sudah dihitung ulang.</p> : null}
          <button type="submit">
            <Save size={18} /> Simpan Settings
          </button>
        </form>
      </Card>
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </Shell>
  );
}
