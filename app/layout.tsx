import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "내가 제일 힘들어 | 익명 한숨 지도",
  description:
    "말하지 못한 피로를 한숨으로 내려놓고, 지도 위에서 서로의 존재를 확인하는 익명 감정 지도 서비스입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
