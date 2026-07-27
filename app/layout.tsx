import type { Metadata } from "next";
import { Almarai, Instrument_Serif } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["latin"],
  weight: ["300", "400", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: "내가 제일 힘들어 | 익명 한숨 지도",
  description:
    "말하지 못한 피로를 한숨으로 남겨놓고, 지도 위에서 서로의 존재를 확인하는 익명 감정 지도 서비스입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${almarai.variable} ${instrumentSerif.variable}`}>{children}</body>
    </html>
  );
}
