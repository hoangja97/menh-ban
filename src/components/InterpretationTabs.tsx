"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Compass, Lightbulb } from "lucide-react";
import type { ChartInterpretationResult } from "@interpretation-engine/types";

export function InterpretationTabs({
  interpretation,
}: {
  interpretation: ChartInterpretationResult;
}) {
  const [activeKey, setActiveKey] = useState(
    interpretation.sections[0]?.key ?? "TONG_QUAN"
  );

  const activeSection =
    interpretation.sections.find((s) => s.key === activeKey) ??
    interpretation.sections[0];

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <h2 className="font-serif-display text-2xl font-bold gradient-text-genz">
            Tóm Tắt Nhanh (8 Hạng Mục)
          </h2>
          <p className="text-xs text-slate-400">
            Tổng hợp trực tiếp từ cấu trúc cung, Chính tinh, Phụ tinh, Tứ Hóa và Vận hạn trên lá số.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {interpretation.sections.map((section) => {
          const isActive = section.key === activeKey;
          return (
            <button
              key={section.key}
              type="button"
              onClick={() => setActiveKey(section.key)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]"
                  : "border-[#D4AF37]/20 bg-[#0B132B] text-[#A9B4C9] hover:text-[#F5F1E6]"
              }`}
            >
              {section.title}
            </button>
          );
        })}
      </div>

      {/* Active Section Content */}
      {activeSection && (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0B132B]/70 p-4">
            <p className="text-sm leading-relaxed text-[#F5F1E6]">
              {activeSection.summary}
            </p>
            {(activeSection.palacesUsed.length > 0 ||
              activeSection.starsCited.length > 0) && (
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#A9B4C9]">
                {activeSection.palacesUsed.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1 rounded border border-[#D4AF37]/30 bg-[#131F3F] px-2 py-0.5 text-[#D4AF37]"
                  >
                    <Compass className="h-3 w-3" />
                    {p}
                  </span>
                ))}
                {activeSection.starsCited.slice(0, 8).map((s, idx) => (
                  <span
                    key={`${s}-${idx}`}
                    className="rounded border border-[#D4AF37]/15 bg-[#131F3F] px-2 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Điểm thuận lợi
              </h3>
              {activeSection.positives.length === 0 ? (
                <p className="text-xs text-[#A9B4C9]">Chưa có dữ liệu.</p>
              ) : (
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5F1E6]/90">
                  {activeSection.positives.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-amber-950/20 p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <AlertCircle className="h-4 w-4" /> Điểm cần lưu ý
              </h3>
              {activeSection.cautions.length === 0 ? (
                <p className="text-xs text-[#A9B4C9]">Không có lưu ý đặc biệt.</p>
              ) : (
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5F1E6]/90">
                  {activeSection.cautions.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#D4AF37]/25 bg-[#0B132B] p-4 text-xs text-[#A9B4C9]">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            <p>
              <strong className="text-[#F5F1E6]">Gợi ý định hướng: </strong>
              {activeSection.advice}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
