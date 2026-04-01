import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const notoSerif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "最后生还者 第一部 | The Last of Us Part I - 完全攻略指南",
  description: "《最后生还者1》完全攻略网站。包含14位角色详解、全武器数据、感染者图鉴、12章节完整攻略、85+收集品位置、游戏机制解析。",
  keywords: ["最后生还者", "The Last of Us", "TLOU", "游戏攻略", "角色介绍", "收集品", "顽皮狗", "Naughty Dog"],
  authors: [{ name: "TLOU Guide" }],
  openGraph: {
    title: "最后生还者 第一部 - 完全攻略指南",
    description: "《最后生还者1》最完整的攻略资源站",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`dark antialiased ${notoSans.variable} ${notoSerif.variable}`}>
      <body className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5] font-sans">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
