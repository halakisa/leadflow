import "./globals.css";

export const metadata = {
  title: "LeadFlow | Müşteri ve Satış Yönetimi",
  description: "Müşteri taleplerini ve satış süreçlerini tek yerden yönetin."
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
