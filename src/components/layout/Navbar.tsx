"use client";

import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ" },
  { href: "/lap-la-so", label: "Lập lá số" },
  { href: "/kham-pha", label: "Khám phá tử vi" },
  { href: "/kien-thuc", label: "Kiến thức" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#d4af37]/15 bg-[#080d1a]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#121a2f] shadow-[0_0_20px_rgba(212,175,55,0.16)] transition group-hover:border-[#d4af37]">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6 text-[#d4af37]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
              <circle cx="18" cy="18" r="8.5" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.65" />
              <path
                d="M18 4V9M18 27V32M4 18H9M27 18H32"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <circle cx="18" cy="18" r="2.6" fill="currentColor" />
            </svg>
          </div>
          <div>
            <div className="font-serif-display text-lg font-bold tracking-[0.16em] text-[#f4f1ea]">
              MỆNH BÀN
            </div>
            <div className="text-[11px] tracking-wider text-[#aeb8ce]">
              TỬ VI PHƯƠNG ĐÔNG HIỆN ĐẠI
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[#d4af37]/15 text-[#e8cf7a]"
                    : "text-[#cbd5e1] hover:bg-white/5 hover:text-[#f4f1ea]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/lap-la-so"
            className="btn-gold inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm"
          >
            <Sparkles className="h-4 w-4" />
            Lập lá số ngay
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/10 p-2 text-[#f4f1ea] md:hidden"
          aria-label="Mở menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#d4af37]/15 bg-[#0b1222] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#d4af37]/15 text-[#e8cf7a]"
                      : "text-[#cbd5e1] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/lap-la-so"
              onClick={() => setOpen(false)}
              className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm"
            >
              <Sparkles className="h-4 w-4" />
              Lập lá số ngay
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
