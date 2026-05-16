import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Silistre — Denizci Tören ve Ses Asistanı",
  description:
    "Gemilerde tören, ikaz ve denizci kültürüne ait sesleri tek arayüzde toplayan ses asistanı.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Silistre",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a1628",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
