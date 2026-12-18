"use client";

import { useState } from "react";
import {
  BookMarked,
  CheckCircle2,
  Compass,
  List,
  Printer,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import type {
  DetailConditionCard,
  DetailedReport,
} from "@interpretation-engine/detailed-report";

const RATING_BADGE: Record<
  DetailConditionCard["rating"],
  { label: string; cls: string }
> = {
  TOT: {
    label: "TỐT",
    cls: "border-emerald-400/50 bg-emerald-500/15 text-emerald-300",
  },
  BINH_HOA: {
    label: "BÌNH HÒA",
    cls: "border-amber-400/40 bg-amber-500/10 text-amber-200",
  },
  XAU: {
    label: "LƯU Ý",
    cls: "border-rose-400/50 bg-rose-500/15 text-rose-300",
  },
};

function ScoreGauge({ score, tier }: { score: number; tier: string }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(212,175,55,0.18)"
            strokeWidth="5"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-sm font-bold text-[#F5F1E6]">
          {score}
        </span>
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#A9B4C9]">
          Điểm đánh giá
        </div>
        <div className="text-xs font-bold text-[#D4AF37]">{tier}</div>
      </div>
    </div>
  );
}

export function DetailedReportView({ report }: { report: DetailedReport }) {
  const [tocOpen, setTocOpen] = useState(false);

  const jumpTo = (id: string) => {
    setTocOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      {/* Thanh hành động đầu báo cáo */}
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5 print:hidden">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-fuchsia-300">
            <Sparkles className="h-3.5 w-3.5" /> Mở Khóa Toàn Bộ 14 Phần
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-bold gradient-text-genz">
            Báo Cáo Luận Giải Chi Tiết (12 Cung & Vận Hạn)
          </h2>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:scale-[1.02] cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          In / Lưu PDF Toàn Bộ
        </button>
      </div>

      {/* PHẦN 1: LUẬN GIẢI TỔNG QUAN */}
      <section
        id="phan-1"
        className="rounded-2xl border border-[#D4AF37]/30 bg-[#131F3F]/90 p-5 sm:p-7 space-y-6"
      >
        <div className="border-b border-[#D4AF37]/25 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            PHẦN 1
          </span>
          <h3 className="font-serif-display text-2xl font-bold text-[#F5F1E6]">
            Luận Giải Tổng Quan & Thiên Bàn
          </h3>
        </div>

        {/* Giải nghĩa 6 thuộc tính Thiên Bàn */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {report.part1Overview.thienBanBreakdown.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4"
            >
              <div className="text-[11px] uppercase tracking-wider text-[#A9B4C9]">
                {item.label}
              </div>
              <div className="mt-1 text-sm font-bold text-[#D4AF37]">
                {item.value}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C9]">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>

        {/* Bức tranh tổng quan điểm số 12 cung */}
        {report.part1Overview.palaceScorecard.length > 0 && (
          <div>
            <h4 className="mb-3 font-serif-display text-xl font-semibold text-[#D4AF37]">
              Bức Tranh Tổng Quan 12 Cung (Mở khóa 12/12)
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {report.part1Overview.palaceScorecard.map((item) => (
                <button
                  key={item.palaceKey}
                  type="button"
                  onClick={() => jumpTo(`phan-${item.palaceKey}`)}
                  className="flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 px-3.5 py-2.5 text-left transition hover:border-[#D4AF37] cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-[#F5F1E6]">
                      {item.palaceName}
                    </div>
                    <div className="text-[11px] text-[#A9B4C9]">
                      {item.canChi}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#D4AF37]">
                      {item.score}/100
                    </div>
                    <div className="text-[10px] text-[#A9B4C9]">{item.tier}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tuổi hợp / xung & Cách cục */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Tuổi Hợp & Tuổi Xung Theo Địa Chi
            </h4>
            <div className="space-y-1.5 text-xs text-[#A9B4C9]">
              <p>
                <strong className="text-emerald-300">Tam Hợp:</strong>{" "}
                {report.part1Overview.ageCompatibility.tamHop.join(", ")}
              </p>
              <p>
                <strong className="text-sky-300">Lục Hợp:</strong>{" "}
                {report.part1Overview.ageCompatibility.lucHop}
              </p>
              <p>
                <strong className="text-rose-300">Tứ Hành Xung:</strong>{" "}
                {report.part1Overview.ageCompatibility.tuHanhXung.join(", ")}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Cách Cục Kinh Điển Phát Hiện ({report.part1Overview.cachCucList.length})
            </h4>
            {report.part1Overview.cachCucList.length === 0 ? (
              <p className="text-xs text-[#A9B4C9]">
                Lá số phối hợp hài hòa nhiều nhóm sao, không thiên lệch về một cách cục đơn lẻ.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {report.part1Overview.cachCucList.map((cc) => (
                  <li key={cc.code} className="text-[#A9B4C9]">
                    <strong className="text-[#F5F1E6]">{cc.name}:</strong>{" "}
                    {cc.description}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* PHẦN 2..13: CHI TIẾT 12 CUNG */}
      {report.palaceChapters.map((chapter) => (
        <section
          key={chapter.palaceKey}
          id={`phan-${chapter.palaceKey}`}
          className="rounded-2xl border border-[#D4AF37]/30 bg-[#131F3F]/90 p-5 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/25 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                PHẦN {chapter.partNumber}
              </span>
              <h3 className="font-serif-display text-2xl font-bold text-[#F5F1E6]">
                Cung {chapter.palaceName} ({chapter.canChi})
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#A9B4C9]">
                {chapter.definition}
              </p>
            </div>
            <ScoreGauge score={chapter.score} tier={chapter.tier} />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {chapter.cards.map((card, idx) => {
              const badge = RATING_BADGE[card.rating];
              return (
                <div
                  key={`${card.title}-${idx}`}
                  className="rounded-xl border border-[#D4AF37]/15 bg-[#0B132B]/75 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#F5F1E6]">
                      {card.title}
                    </h4>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-bold ${badge.cls}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A9B4C9]">
                    {card.content}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* PHẦN 14: LUẬN NĂM & THÁNG */}
      <section
        id="phan-14"
        className="rounded-2xl border border-[#D4AF37]/30 bg-[#131F3F]/90 p-5 sm:p-7 space-y-5"
      >
        <div className="border-b border-[#D4AF37]/25 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            PHẦN 14
          </span>
          <h3 className="font-serif-display text-2xl font-bold text-[#F5F1E6]">
            {report.part14Annual.yearTheme}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-[#F5F1E6]">
          {report.part14Annual.summary}
        </p>

        {report.part14Annual.available && (
          <>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4">
                <div className="font-semibold text-[#D4AF37]">Đại Vận</div>
                <p className="mt-1.5 leading-relaxed text-[#A9B4C9]">
                  {report.part14Annual.daiVanText}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4">
                <div className="font-semibold text-[#D4AF37]">Tiểu Vận & Thái Tuế</div>
                <p className="mt-1.5 leading-relaxed text-[#A9B4C9]">
                  {report.part14Annual.tieuVanText}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/75 p-4">
                <div className="font-semibold text-[#D4AF37]">Lưu Tứ Hóa</div>
                <p className="mt-1.5 leading-relaxed text-[#A9B4C9]">
                  {report.part14Annual.luuTuHoaText}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
                <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Việc Nên Làm
                </h4>
                <ul className="space-y-1.5 text-xs text-[#F5F1E6]/90">
                  {report.part14Annual.shouldDo.map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-rose-500/25 bg-rose-950/20 p-4">
                <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-300">
                  <XCircle className="h-4 w-4" /> Việc Nên Tránh
                </h4>
                <ul className="space-y-1.5 text-xs text-[#F5F1E6]/90">
                  {report.part14Annual.shouldAvoid.map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Nút Mục Lục nổi (Floating Drawer) */}
      <div className="fixed bottom-5 right-5 z-50 print:hidden">
        {tocOpen && (
          <div className="mb-3 w-72 max-h-[70vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/50 bg-[#0B132B] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-[#D4AF37]/20 pb-2">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                <BookMarked className="h-4 w-4" /> Mục Lục (14 Phần)
              </span>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="text-[#A9B4C9] hover:text-[#F5F1E6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1 text-xs">
              <button
                type="button"
                onClick={() => jumpTo("phan-1")}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[#F5F1E6] hover:bg-[#131F3F] cursor-pointer"
              >
                <span>1. Luận giải tổng quan</span>
                <Compass className="h-3.5 w-3.5 text-[#D4AF37]" />
              </button>
              {report.palaceChapters.map((ch) => (
                <button
                  key={ch.palaceKey}
                  type="button"
                  onClick={() => jumpTo(`phan-${ch.palaceKey}`)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[#A9B4C9] hover:bg-[#131F3F] hover:text-[#F5F1E6] cursor-pointer"
                >
                  <span>
                    {ch.partNumber}. Cung {ch.palaceName}
                  </span>
                  <span className="font-semibold text-[#D4AF37]">
                    {ch.score}đ
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => jumpTo("phan-14")}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[#F5F1E6] hover:bg-[#131F3F] cursor-pointer"
              >
                <span>14. Luận năm & tháng</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setTocOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-violet-400/50 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-bold text-white shadow-xl shadow-fuchsia-500/30 transition hover:scale-105 cursor-pointer"
        >
          <List className="h-4 w-4" />
          Mục lục
        </button>
      </div>
    </div>
  );
}
