import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://al-hnani-software.onrender.com"),
  title: {
    default: "الحناني للبرمجيات | هندسة حلول رقمية تصنع الفرق",
    template: "%s | الحناني للبرمجيات"
  },
  description: "شركة الحناني للبرمجيات: هندسة منصات SaaS، أنظمة ERP والمحاسبة، تطبيقات الويب والجوال، وحلول الذكاء الاصطناعي.",
  openGraph: {
    title: "الحناني للبرمجيات",
    description: "نبني التقنية التي تحرّك أعمالك إلى الأمام.",
    locale: "ar",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}