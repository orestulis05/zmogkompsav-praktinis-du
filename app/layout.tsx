import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "GT3 Vault | Private GT3 Showroom",
  description:
    "Interaktyvus GT3 automobilių showroom su modelių apžvalgomis, test drive užklausa ir privataus pasiūlymo srautu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lt" data-theme="light" className="h-full antialiased">
      <body className="min-h-full">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
