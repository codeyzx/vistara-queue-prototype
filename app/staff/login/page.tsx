"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { Card, Field, Shell } from "@/components/ui";

export default function StaffLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("staff@vistara.local");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (email === "staff@vistara.local" && password === "password") {
      window.localStorage.setItem("vistara-staff-auth", "true");
      router.push("/staff/dashboard");
      return;
    }
    setError("Email atau password tidak sesuai.");
  }

  return (
    <Shell compact>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Area Staf</span>
          <h1>Masuk untuk kelola antrean.</h1>
          <p>Gunakan akun dummy prototype.</p>
        </div>
        <Link className="button secondary" href="/queue/register">
          Halaman Pelanggan
        </Link>
      </header>
      <Card>
        <form className="form-stack" onSubmit={submit}>
          <Field label="Email">
            <input value={email} onChange={(event) => setEmail(event.target.value)} />
          </Field>
          <Field label="Password">
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" />
          </Field>
          {error ? <p className="notification">{error}</p> : null}
          <button type="submit">
            <LogIn size={18} /> Masuk Dashboard
          </button>
        </form>
      </Card>
    </Shell>
  );
}
