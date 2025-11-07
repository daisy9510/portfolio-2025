import "./globals.css";
import type { Metadata } from "next";
import { Inter, Kotta_One } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // 👈 定義成 CSS 變數
});

const kotta = Kotta_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-kotta",
});

export const metadata: Metadata = {
  title: "Daisy Yang — Portfolio",
  description: "UI/UX designer who loves building simple, beautiful products.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${kotta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}