"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Crown, Sparkles, Wrench } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ" },
  { href: "/kham-pha", label: "Khám phá", icon: Sparkles },
  { href: "/cong-cu", label: "13 Công cụ", icon: Wrench },
  { href: "/kien-thuc", label: "Kiến thức", icon: BookOpen },
  { href: "/ve-chung-toi", label: "Giới thiệu" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B101B]/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0C45A]/40 bg-[#131B2B] text-[#F0C45A] shadow-inner transition group-hover:border-[#F0C45A]">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="font-serif-display text-base font-bold tracking-wider text-[#F0C45A] sm:text-lg">
              MỆNH BÀN ĐÔNG PHƯƠNG
            </div>
            <div className="hidden sm:block text-[11px] text-slate-400">
              Huyền Học Số Thời Đại Mới
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#182235] text-[#F0C45A] border border-[#F0C45A]/30"
                    : "text-slate-400 hover:bg-[#131B2B] hover:text-slate-100"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#F0C45A]/40 bg-[#F0C45A]/15 px-3 py-1 text-xs font-semibold text-[#F0C45A]">
            <Crown className="h-3.5 w-3.5" />
            Mở Khóa 100%
          </span>
          <Link
            href="/lap-la-so"
            className="rounded-lg bg-[#F0C45A] px-3.5 py-1.5 text-xs font-bold text-[#0B101B] transition hover:bg-[#F7D783]"
          >
            Lập Lá Số Mới
          </Link>
        </div>
      </div>
    </header>
  );
}
