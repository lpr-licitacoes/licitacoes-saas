import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LicitaSaaS",
  description: "Sistema SaaS de gestão de licitações",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}