"use client";

import { AlertCircle, BookOpenCheck, CheckCircle2, Compass, Lightbulb } from "lucide-react";
import { useState } from "react";
import { InterpretationSection } from "@/lib/tuvi/types";

interface InterpretationPanelProps {
  sections: InterpretationSection[];
}

export function InterpretationPanel({ sections }: InterpretationPanelProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "tong_quan");
  const current = sections.find((s) => s.id === activeId) ?? sections[0];

  if (!current) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar 8 chuyên mục */}
      <aside className="lg:col-span-4">
        <div className="celestial-card rounded-2xl p-3">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
            8 Chuyên mục luận giải
          </div>
          <div className="mt-1 space-y-1">
            {sections.map((section) => {
              const active = section.id === current.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveId(section.id)}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? "border border-[#d4af37]/45 bg-[#d4af37]/15 text-[#f4f1ea]"
                      : "border border-transparent text-[#aeb8ce] hover:bg-white/5 hover:text-[#f4f1ea]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? "bg-[#d4af37] text-[#080d1a]"
                        : "bg-white/10 text-[#cbd5e1]"
                    }`}
                  >
                    {section.order}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{section.title}</div>
                    <div className="truncate text-[11px] text-[#8f9bb6]">{section.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Nội dung chuyên mục đang chọn */}
      <article className="space-y-5 lg:col-span-8">
        <div className="celestial-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
                Phần {current.order} / {sections.length}
              </span>
              <h3 className="font-serif-display mt-1 text-2xl font-bold text-[#f4f1ea]">
                {current.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#aeb8ce]">{current.subtitle}</p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-[#e6e9f2] sm:text-[15px]">
            {current.summary}
          </p>

          {/* Cung & Sao liên quan */}
          <div className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-[#090e1a]/75 p-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
                <Compass className="h-3.5 w-3.5" />
                Cung liên quan
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {current.relatedPalaces.map((p, idx) => (
                  <span
                    key={`${p.chiIndex}-${idx}`}
                    className="rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-1 text-xs text-[#f3e09f]"
                  >
                    {p.palaceName} ({p.canChi})
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
                <BookOpenCheck className="h-3.5 w-3.5" />
                Sao trọng tâm
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {current.relatedStars.map((star, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-[#e2e8f0]"
                  >
                    {star}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cơ sở luận giải */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#aeb8ce]">
              Cơ sở của phần luận giải (minh bạch từ lá số)
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#cbd5e1]">
              {current.basis.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-[#d4af37]">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Điểm tích cực & Cần lưu ý */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Điểm tích cực
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-emerald-100/90">
                {current.strengths.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-400/25 bg-amber-950/25 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                <AlertCircle className="h-4 w-4" />
                Khía cạnh cần lưu ý
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-amber-100/90">
                {current.cautions.map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lời khuyên tham khảo */}
          <div className="mt-5 rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f3e09f]">
              <Lightbulb className="h-4 w-4" />
              Lời khuyên mang tính tham khảo
            </div>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#f4f1ea]/90">
              {current.advice.map((a, i) => (
                <li key={i}>→ {a}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
