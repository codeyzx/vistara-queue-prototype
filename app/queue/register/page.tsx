"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Camera, LogIn, UserPlus } from "lucide-react";
import { Card, Field, Shell } from "@/components/ui";
import { ContactType, nextQueueNumber } from "@/lib/queue";
import { useQueueStore } from "@/lib/use-queue-store";

export default function QueueRegisterPage() {
  const router = useRouter();
  const { state, hydrated, addCustomer } = useQueueStore();
  const [name, setName] = useState("");
  const [contactType, setContactType] = useState<ContactType>("instagram");
  const [contactValue, setContactValue] = useState("");
  const [error, setError] = useState("");

  if (!hydrated) {
    return (
      <Shell compact>
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="skeleton-pulse" style={{ display: "grid", gap: "16px" }}>
            <div style={{ height: "32px", background: "var(--line)", borderRadius: "6px", width: "60%", margin: "0 auto" }}></div>
            <div style={{ height: "16px", background: "var(--line)", borderRadius: "4px", width: "40%", margin: "0 auto" }}></div>
            <div className="spinner"></div>
            <p className="muted">Memuat sistem antrean Vistara...</p>
          </div>
        </Card>
      </Shell>
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !contactValue.trim()) {
      setError("Nama dan kontak wajib diisi.");
      return;
    }
    const nextNumber = nextQueueNumber(state.queueEntries);
    addCustomer({
      name: name.trim(),
      contactType,
      contactValue: contactValue.trim(),
      paymentStatus: "unpaid",
      actor: "customer",
    });
    router.push(`/queue/status/${nextNumber.toLowerCase()}`);
  }

  return (
    <Shell compact>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Vistara Photobooth</span>
          <h1>Masuk antrean dari HP kamu.</h1>
          <p>Daftar, dapat nomor antrean, lalu pantau giliran tanpa menumpuk di area booth.</p>
        </div>
        <nav className="nav">
          <Link className="button secondary" href="/staff/login">
            <LogIn size={16} /> Staf
          </Link>
        </nav>
      </header>

      <Card className="ticket">
        <Camera size={28} />
        <p className="muted" style={{ color: "rgba(255,255,255,.72)" }}>
          {state.eventName}
        </p>
        <h2 style={{ fontSize: "clamp(28px, 8vw, 42px)", margin: "8px 0 0", maxWidth: 420 }}>
          Nomor antrean muncul setelah daftar.
        </h2>
      </Card>

      <Card className="customer-form-card">
        <form className="form-stack" onSubmit={submit}>
          <Field label="Nama pelanggan">
            <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Naya" />
          </Field>
          <div className="grid grid-2">
            <Field label="Jenis kontak">
              <select value={contactType} onChange={(event) => setContactType(event.target.value as ContactType)}>
                <option value="instagram">Instagram</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </Field>
            <Field label="Kontak">
              <input
                autoComplete={contactType === "instagram" ? "off" : "tel"}
                value={contactValue}
                onChange={(event) => setContactValue(event.target.value)}
                placeholder={contactType === "instagram" ? "@username" : "08xxxxxxxxxx"}
              />
            </Field>
          </div>
          <div className="notification">
            Status pembayaran akan dicek oleh staf. Setelah daftar, status awal kamu adalah Belum Bayar.
          </div>
          {error ? <p className="notification">{error}</p> : null}
          <button className="sticky-submit" type="submit">
            <UserPlus size={18} /> Masuk Antrean
          </button>
        </form>
      </Card>
    </Shell>
  );
}
