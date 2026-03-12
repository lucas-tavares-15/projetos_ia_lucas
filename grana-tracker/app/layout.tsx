import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grana Track",
  description: "Extrato financeiro simplificado",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Grana",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#211511",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
      </head>
      <body className="font-sans antialiased bg-bg-dark text-text-floral" style={{ fontFamily: "'Inter', sans-serif" }}>
        <main className="max-w-md mx-auto px-4 py-6 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
