"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: window.location.origin + "/login",
        },
      });
      if (authError) throw authError;

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
      } else {
        setMessage("Hesabın oluşturuldu. E-posta adresine gönderilen doğrulama bağlantısına tıklayıp giriş yapabilirsin.");
      }
    } catch (err) {
      setError(err?.message || "Hesap oluşturulamadı. Bilgilerini kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="brand" href="/login">LeadFlow<span>.</span></Link>
        <p className="eyebrow">İŞİNİ DAHA KOLAY YÖNET</p>
        <h1>Hesabını oluştur</h1>
        <p className="muted">Müşteri taleplerini tek yerden takip etmeye başla.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Ad soyad</label>
          <input id="name" type="text" autoComplete="name" placeholder="Adın ve soyadın"
            value={name} onChange={(e) => setName(e.target.value)} required />

          <label htmlFor="email">E-posta</label>
          <input id="email" type="email" autoComplete="email" placeholder="ornek@eposta.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label htmlFor="password">Şifre</label>
          <input id="password" type="password" autoComplete="new-password" placeholder="En az 8 karakter"
            value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />

          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Hesap oluşturuluyor..." : "Ücretsiz hesap oluştur"}
          </button>
        </form>

        <p className="auth-switch">Zaten hesabın var mı? <Link href="/login">Giriş yap</Link></p>
        <p className="security-note">Hesap oluşturarak hizmet koşullarını kabul etmiş olursun.</p>
      </section>
    </main>
  );
}
