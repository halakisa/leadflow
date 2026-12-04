import "./globals.css";

export const metadata = {
  title: "LeadFlow | İşletmeni tek yerden yönet",
  description: "Müşteri, teklif, görev, ekip, stok ve finans süreçlerini tek bir işletme çalışma alanında yönet.",
  keywords: ["işletme yönetim programı", "müşteri takip programı", "teklif takip sistemi", "küçük işletme yönetimi"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
