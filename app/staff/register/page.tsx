"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Card, EmptyState, Field, Shell, ToastStack } from "@/components/ui";
import { ContactType, PaymentStatus } from "@/lib/queue";
import { useToasts } from "@/lib/use-toasts";
import { useQueueStore } from "@/lib/use-queue-store";

function useStaffAuth() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    setAllowed(window.localStorage.getItem("vistara-staff-auth") === "true");
  }, []);
  return allowed;
}

export default function StaffRegisterPage() {
  const router = useRouter();
  const auth = useStaffAuth();
  const { addCustomer, hydrated } = useQueueStore();
  const { toasts, pushToast, dismissToast } = useToasts();
  const [name, setName] = useState("");
  const [contactType, setContactType] = useState<ContactType>("instagram");
  const [contactValue, setContactValue] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("unpaid");
  const [staffNotes, setStaffNotes] = useState("");
  const [created, setCreated] = useState("");

  if (auth === null || !hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat form pendaftaran staf...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  if (auth === false) {
    return (
      <Shell compact>
        <EmptyState title="Perlu login staf" body="Masuk dulu untuk membuka form pendaftaran manual." />
        <Link className="button" href="/staff/login">
          Login Staf
        </Link>
      </Shell>
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !contactValue.trim()) return;
    addCustomer({ name, contactType, contactValue, paymentStatus, staffNotes, actor: "staff" });
    pushToast({ title: "Pelanggan ditambahkan", body: `${name} masuk ke antrean.`, tone: "success" });
    setCreated(`${name} masuk antrean.`);
    setName("");
    setContactValue("");
    setStaffNotes("");
  }

  return (
    <Shell compact>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Daftar Manual</span>
          <h1>Tambahkan pelanggan dari meja staf.</h1>
        </div>
        <Link className="button secondary" href="/staff/dashboard">
          Kembali Dashboard
        </Link>
      </header>
      <Card>
        <form className="form-stack" onSubmit={submit}>
          <Field label="Nama pelanggan">
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </Field>
          <div className="grid grid-2">
            <Field label="Jenis kontak">
              <select value={contactType} onChange={(event) => setContactType(event.target.value as ContactType)}>
                <option value="instagram">Instagram</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </Field>
            <Field label="Kontak">
              <input value={contactValue} onChange={(event) => setContactValue(event.target.value)} required />
            </Field>
          </div>
          <Field label="Status pembayaran">
            <select value={paymentStatus} onChange={(event) => setPaymentStatus(event.target.value as PaymentStatus)}>
              <option value="paid">Sudah Bayar</option>
              <option value="unpaid">Belum Bayar</option>
            </select>
          </Field>
          <Field label="Catatan staf">
            <textarea value={staffNotes} onChange={(event) => setStaffNotes(event.target.value)} rows={3} />
          </Field>
          {created ? <p className="notification">{created}</p> : null}
          <button type="submit">
            <UserPlus size={18} /> Tambahkan ke Antrean
          </button>
          <button type="button" className="secondary" onClick={() => router.push("/staff/dashboard")}>
            Lihat Dashboard
          </button>
        </form>
      </Card>
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </Shell>
  );
}
