"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const supabase = getSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) throw authError;
      router.replace("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err?.message || "Giriş yapılamadı. Bilgilerinizi kontrol edip tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="brand" href="/login">LeadFlow<span>.</span></Link>
        <p className="eyebrow">MÜŞTERİ VE SATIŞ YÖNETİMİ</p>
        <h1>Tekrar hoş geldin</h1>
        <p className="muted">Hesabına giriş yaparak kaldığın yerden devam et.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">E-posta</label>
          <input id="email" type="email" autoComplete="email" placeholder="ornek@eposta.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label htmlFor="password">Şifre</label>
          <input id="password" type="password" autoComplete="current-password" placeholder="Şifren"
            value={password} onChange={(e) => setPassword(e.target.value)} required />

          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Giriş yapılıyor..." : "Giriş yap"}
          </button>
        </form>

        <p className="auth-switch">Henüz hesabın yok mu? <Link href="/register">Ücretsiz hesap oluştur</Link></p>
        <p className="security-note">Güvenli müşteri yönetimi. Verilerin hesabına özel korunur.</p>
      </section>
    </main>
  );
}
