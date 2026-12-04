import { createBrowserClient } from "@supabase/ssr";

let client;

export function getSupabaseBrowserClient() {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!url || !key) {
      throw new Error("Supabase yapılandırması eksik. Lütfen ortam değişkenlerini kontrol edin.");
    }

    client = createBrowserClient(url, key);
  }

  return client;
}
