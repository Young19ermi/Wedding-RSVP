
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaleb & Semawit | Wedding Invitation",
  description:
    "Join us as we celebrate the wedding of Kaleb and Semawit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="am">
      <body>{children}</body>
    </html>
  );
}
