import type { Metadata } from "next";
import Link from "next/link";
import { Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MỆNH BÀN — Tử Vi Gen Z · Mở Khóa 100%",
  description:
    "Nền tảng tra cứu & luận giải Tử Vi Đẩu Số phong cách hiện đại, minh bạch thuật toán, mở khóa toàn bộ 14 phần chi tiết & trợ lý AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col antialiased selection:bg-fuchsia-500/30 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-800/80 bg-[#080C14] py-6 text-center text-xs text-slate-400 print:hidden">
          <div className="mx-auto max-w-7xl px-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-serif-display font-bold tracking-wider text-[#F0C45A]">
              MỆNH BÀN ĐÔNG PHƯƠNG · HUYỀN HỌC SỐ
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-[11px]">
              <Link href="/lap-la-so" className="hover:text-[#F0C45A]">Lập lá số</Link>
              <Link href="/kham-pha" className="hover:text-[#F0C45A]">Khám phá</Link>
              <Link href="/cong-cu" className="hover:text-[#F0C45A]">13 Công cụ</Link>
              <Link href="/kien-thuc" className="hover:text-[#F0C45A]">Kiến thức</Link>
              <Link href="/ve-chung-toi" className="hover:text-[#F0C45A]">Giới thiệu</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
