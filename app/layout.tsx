import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Outfit({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omnexa Digitals",
  description:
    "Top up game, pulsa, token listrik, dan e-wallet. Harga tampil sebelum bayar pakai QRIS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Script src="/omnexadigitals.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
