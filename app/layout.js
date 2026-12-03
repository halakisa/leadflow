import "./globals.css";
export const metadata = {
  title: "LeadFlow",
  description: "Customer Management and Sales Platform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        padding: 0,
        fontFamily: "Arial, sans-serif"
      }}>
        {children}
      </body>
    </html>
  );
}
