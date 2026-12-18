"use client";

import { CalendarRange, Clock3, Compass, Layers, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { AnnualFortuneReport } from "@/lib/tuvi/types";

interface AnnualFortunePanelProps {
  chartId: string;
  initialReport: AnnualFortuneReport;
}

export function AnnualFortunePanel({
  chartId,
  initialReport,
}: AnnualFortunePanelProps) {
  const [report, setReport] = useState<AnnualFortuneReport>(initialReport);
  const [selectedYear, setSelectedYear] = useState<number>(initialReport.targetYear);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentYear = new Date().getFullYear();
  const quickYears = [
    currentYear - 1,
    currentYear,
    currentYear + 1,
    currentYear + 2,
    currentYear + 3,
  ];

  async function fetchYear(year: number) {
    if (year < 1900 || year > 2100) return;
    setSelectedYear(year);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/charts/${encodeURIComponent(chartId)}/annual?year=${year}`);
      const data = (await res.json()) as { report?: AnnualFortuneReport; error?: string };
      if (!res.ok || !data.report) {
        setError(data.error ?? "Không thể tải vận trình năm đã chọn.");
        return;
      }
      setReport(data.report);
    } catch {
      setError("Lỗi kết nối khi tính vận trình theo năm.");
    } finally {
      setLoading(false);
    }
  }

  const { daiVan, tieuVan, luuNien } = report.cycle;

  return (
    <div className="space-y-6">
      {/* Bộ chọn năm xem */}
      <div className="celestial-card rounded-2xl p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
              <CalendarRange className="h-3.5 w-3.5" />
              Tra cứu vận trình theo năm
            </div>
            <h3 className="font-serif-display mt-1 text-2xl font-bold text-[#f4f1ea]">
              Năm {report.targetYear} — {report.targetYearCanChi} ({report.lunarAge} tuổi mụ)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {quickYears.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => void fetchYear(y)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  selectedYear === y
                    ? "border-[#d4af37] bg-[#d4af37] text-[#080d1a]"
                    : "border-white/15 bg-[#090e1a] text-[#cbd5e1] hover:border-[#d4af37]/50"
                }`}
              >
                {y}
              </button>
            ))}
            <input
              type="number"
              min={1900}
              max={2100}
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              onBlur={() => void fetchYear(selectedYear)}
              aria-label="Nhập năm tùy chọn"
              className="input-celestial w-24 px-2.5 py-1.5 text-xs"
            />
            {loading && <Loader2 className="h-4 w-4 animate-spin text-[#d4af37]" />}
          </div>
        </div>

        {error && (
          <div className="mt-3 rounded-lg border border-rose-500/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-200">
            {error}
          </div>
        )}

        {/* Khối phân tách rạch ròi 3 tầng vận trình */}
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[#d4af37]/35 bg-[#d4af37]/10 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f3e09f]">
              <Compass className="h-4 w-4" />
              1. Đại vận (10 năm)
            </div>
            <div className="mt-2 text-base font-bold text-[#f4f1ea]">
              {daiVan
                ? `Cung ${daiVan.palaceName} (${daiVan.canChi})`
                : "Ngoài khung Đại vận chuẩn"}
            </div>
            <div className="mt-1 text-xs text-[#e8cf7a]">
              {daiVan ? `Giai đoạn ${daiVan.startAge} – ${daiVan.endAge} tuổi mụ` : "—"}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#cbd5e1]">
              {daiVan?.ruleNote ?? "Kiểm tra lại năm xem so với năm sinh."}
            </p>
          </div>

          <div className="rounded-xl border border-teal-400/30 bg-teal-950/25 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
              <Clock3 className="h-4 w-4" />
              2. Tiểu vận / Tiểu hạn (1 năm)
            </div>
            <div className="mt-2 text-base font-bold text-[#f4f1ea]">
              Cung {tieuVan.chiName} ({tieuVan.palaceName} gốc)
            </div>
            <div className="mt-1 text-xs text-teal-200">
              Chiều dịch chuyển: {tieuVan.direction === "thuan" ? "Thuận (Nam)" : "Nghịch (Nữ)"}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#cbd5e1]">
              {tieuVan.ruleNote}
            </p>
          </div>

          <div className="rounded-xl border border-indigo-400/35 bg-indigo-950/30 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-300">
              <Layers className="h-4 w-4" />
              3. Lưu niên ({report.targetYearCanChi})
            </div>
            <div className="mt-2 text-base font-bold text-[#f4f1ea]">
              Thái Tuế tại {luuNien.chiName} ({luuNien.palaceName} gốc)
            </div>
            <div className="mt-1 text-xs text-indigo-200">
              Lưu Tứ Hóa: Lộc {luuNien.tuHoa.loc} • Kỵ {luuNien.tuHoa.ky}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#cbd5e1]">
              {luuNien.ruleNote}
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl border border-white/10 bg-[#080d1a]/75 p-3 text-xs leading-relaxed text-[#aeb8ce]">
          <strong className="text-[#e8cf7a]">Nguyên tắc phân tách:</strong>{" "}
          {report.cycleSeparationNote}
        </p>
      </div>

      {/* 6 khía cạnh vận trình năm */}
      <div className="grid gap-4 md:grid-cols-2">
        {report.sections.map((sec) => (
          <div key={sec.key} className="celestial-card rounded-2xl p-5">
            <h4 className="font-serif-display text-lg font-bold text-[#f3e09f]">
              {sec.title}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#e2e8f0]">{sec.content}</p>
            <div className="mt-3.5 border-t border-white/10 pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8f9bb6]">
                Yếu tố tử vi liên quan
              </div>
              <ul className="mt-1.5 space-y-1 text-xs text-[#aeb8ce]">
                {sec.astrologicalBasis.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Các mốc thời điểm cần chú ý trong năm */}
      <div className="celestial-card rounded-2xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#e8cf7a]">
          <Sparkles className="h-4 w-4" />
          4 Mốc Nguyệt hạn đáng lưu ý trong năm {report.targetYear} (theo tháng Âm lịch)
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {report.keyMonthsToWatch.map((m) => (
            <div
              key={m.lunarMonth}
              className="rounded-xl border border-white/10 bg-[#090e1a]/75 p-3.5"
            >
              <div className="text-xs font-bold text-[#f3e09f]">
                Tháng {m.lunarMonth} Âm lịch (Cung {m.chiName})
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#cbd5e1]">{m.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
