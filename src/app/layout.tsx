import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const suit = localFont({
  src: "./fonts/SUIT-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-suit",
});

export const metadata: Metadata = {
  title: "골든랩 Goldenlabs",
  description: "실시간 3D 웹 쇼룸, 웹 서비스, 모바일 앱, 클라우드 구축과 운영. Lexus ES 500e 웹 쇼룸을 볼 수 있습니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={suit.variable}>
      <body>{children}</body>
    </html>
  );
}
