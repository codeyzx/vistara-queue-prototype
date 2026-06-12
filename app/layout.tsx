import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vistara Queue Prototype",
  description: "Prototype Sistem Estimasi Antrean Vistara Photobooth",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
