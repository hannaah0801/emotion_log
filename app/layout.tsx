import type { Metadata, Viewport } from "next";
import { Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const notoSerifSC = Noto_Serif_SC({
  // Next.js 当前为该字体列出的子集不含 chinese-simplified，只能用下列之一或组合。
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  // 与 globals.css 里 Tailwind 的 --font-serif 区分开，避免同名变量自引用
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "心灵日记 | 情绪记录",
  description: "记录你的情绪，觉察内心的声音",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f5f0eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${notoSerifSC.variable} bg-background`}>
      <body className="font-serif antialiased min-h-screen">{children}</body>
    </html>
  );
}
