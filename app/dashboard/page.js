"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

export default function DashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseBrowserClient();

    supabase.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;
      if (authError || !data.user) {
        router.replace("/login");
        return;
      }
      setEmail(data.user.email || "");
      setChecking(false);
    }).catch(() => {
      if (active) {
        setError("Oturum kontrol edilemedi. Lütfen yeniden giriş yap.");
        setChecking(false);
      }
    });

    return () => { active = false; };
  }, [router]);

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  if (checking) return <main className="dashboard-shell"><p className="muted">Oturum kontrol ediliyor...</p></main>;

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <a className="brand" href="/dashboard">LeadFlow<span>.</span></a>
        <button className="secondary-button" onClick={handleSignOut}>Çıkış yap</button>
      </header>
      <section className="welcome-panel">
        <p className="eyebrow">ÇALIŞMA ALANI</p>
        <h1>Hoş geldin</h1>
        <p className="muted">{email}</p>
        {error ? <p className="form-error">{error}</p> : <p className="muted">Hesabın başarıyla açıldı. Müşteri yönetimi alanın hazır.</p>}
      </section>
    </main>
  );
}
