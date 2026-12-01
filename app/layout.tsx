import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نظام خدمات غسيل السيارات",
  description: "نظام عربي لإدارة حجوزات وخدمات غسيل السيارات وبرنامج الولاء.",
  icons: { icon: { url: "/brand/valvana-v-gold.png", type: "image/png", sizes: "128x128" } },
  other: {
    "codex-preview": "development",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
