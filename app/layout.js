import "./globals.css";

export const metadata = {
  title: "LeadFlow | Müşteri, teklif ve iş takibi",
  description: "Müşteri taleplerini, teklif paylaşımını ve proje takibini tek bir çalışma alanında düzenle."
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
