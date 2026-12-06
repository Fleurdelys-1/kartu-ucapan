import type { Metadata } from "next";
import { Fredoka, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Untuk Kak Afifah — Kartu Ucapan Terima Kasih",
  description:
    "Kartu ucapan terima kasih interaktif untuk Coach Kak Afifah dari seluruh anggota tim.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-pastel-pink selection:text-ink-primary">
        {children}
      </body>
    </html>
  );
}
