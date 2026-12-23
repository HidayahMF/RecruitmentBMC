import React from "react";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { hcApi } from "@/hc/services/hcApi";
import type { HCAuthUser } from "@/hc/types";

export function HCLoginPage({ onAuthenticated }: { onAuthenticated: (user: HCAuthUser) => void }) {
  const [nip, setNip] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [feedback, setFeedback] = React.useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    if (!nip.trim() || !password) {
      setFeedback("NIP dan password wajib diisi.");
      return;
    }
    try {
      const result = await hcApi.login({ nip: nip.trim(), password });
      onAuthenticated(result.user);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Autentikasi HC belum tersedia.");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-5 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8" aria-labelledby="hc-login-title">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand">
          <ArrowLeft size={16} aria-hidden="true" /> Kembali ke website publik
        </a>
        <div className="mt-10 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand"><LockKeyhole size={22} aria-hidden="true" /></div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-brand">BMC Human Capital</p>
        <h1 id="hc-login-title" className="mt-3 text-3xl font-bold tracking-tight">Masuk ke dashboard HC</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Gunakan NIP pegawai HC. Password menggunakan tanggal lahir dengan format DDMMYY atau DD/MM/YY.</p>
        <form className="mt-8 space-y-5" onSubmit={submit}>
          <label className="grid gap-2 text-sm font-semibold text-ink">NIP<input type="text" value={nip} onChange={(event) => setNip(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10" autoComplete="username" inputMode="numeric" /></label>
          <label className="grid gap-2 text-sm font-semibold text-ink">Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="DDMMYY atau DD/MM/YY" pattern="(?:\d{6}|\d{2}/\d{2}/\d{2})" title="Masukkan DDMMYY atau DD/MM/YY" className="h-11 rounded-lg border border-line bg-white px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10" autoComplete="current-password" /></label>
          {feedback && <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-sm leading-6 text-amber-900" role="alert">{feedback}</p>}
          <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">Masuk</button>
        </form>
        <p className="mt-6 border-t border-line pt-5 text-xs leading-5 text-muted">Akses dibatasi untuk pegawai pada departemen HC (`depart_id = 0300`). Role Admin HC ditentukan oleh konfigurasi backend.</p>
      </section>
    </main>
  );
}
