import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import FooterCopyright from "@/components/FooterCopyright";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AQuien — Intercambios de regalo sin fricción",
  description:
    "Organiza tu amigo secreto con reglas de exclusión, listas de deseos y enlaces privados directos por WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="es">
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-emerald-600/15 selection:text-emerald-600`}
      >
        {adsenseClientId && (
          <Script
            async
            src={`https://googlesyndication.com{adsenseClientId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10 sm:py-14">
          {children}
        </main>

        <FooterCopyright />
        <Analytics />
      </body>
    </html>
  );
}
