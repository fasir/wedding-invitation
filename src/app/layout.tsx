import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ali Aslah & Majida Mumthaz | Wedding Invitation",
  description: "Join us to celebrate the wedding reception of Ali Aslah & Majida Mumthaz on Sunday, 28th June 2026 at White Castle Auditorium, Calicut.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}



