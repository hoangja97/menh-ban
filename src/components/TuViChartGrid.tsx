"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Globe, Info, Star } from "lucide-react";
import type {
  FiveElement,
  PalaceData,
  StarBrightness,
  StarPlacement,
  TuHoaType,
  TuViChartResult,
} from "@tuvi-engine/types";

const ELEMENT_COLORS: Record<FiveElement, string> = {
  KIM: "text-slate-200",
  MOC: "text-emerald-400",
  THUY: "text-sky-400",
  HOA: "text-rose-400",
  THO: "text-[#F0C45A]",
};

const BRIGHTNESS_PILL: Record<StarBrightness, { short: string; full: string; cls: string }> = {
  MIEU: {
    short: "M",
    full: "Miếu Địa",
    cls: "border-[#F0C45A]/50 bg-[#F0C45A]/15 text-[#F0C45A]",
  },
  VUONG: {
    short: "V",
    full: "Vượng Địa",
    cls: "border-amber-500/50 bg-amber-500/15 text-amber-300",
  },
  DAC: {
    short: "Đ",
    full: "Đắc Địa",
    cls: "border-emerald-500/50 bg-emerald-500/15 text-emerald-300",
  },
  BINH: {
    short: "B",
    full: "Bình Hòa",
    cls: "border-slate-500/40 bg-slate-500/15 text-slate-300",
  },
  HAM: {
    short: "H",
    full: "Hãm Địa",
    cls: "border-rose-500/50 bg-rose-500/15 text-rose-300",
  },
};

const TU_HOA_BADGE: Record<TuHoaType, { label: string; cls: string }> = {
  HOA_LOC: { label: "Lộc", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40" },
  HOA_QUYEN: { label: "Quyền", cls: "bg-amber-500/20 text-amber-300 border-amber-400/40" },
  HOA_KHOA: { label: "Khoa", cls: "bg-sky-500/20 text-sky-300 border-sky-400/40" },
  HOA_KY: { label: "Kỵ", cls: "bg-rose-500/20 text-rose-300 border-rose-400/40" },
};

const GRID_POSITIONS: Array<{ chiIndex: number; row: number; col: number }> = [
  { chiIndex: 5, row: 1, col: 1 }, // Tỵ
  { chiIndex: 6, row: 1, col: 2 }, // Ngọ
  { chiIndex: 7, row: 1, col: 3 }, // Mùi
  { chiIndex: 8, row: 1, col: 4 }, // Thân
  { chiIndex: 4, row: 2, col: 1 }, // Thìn
  { chiIndex: 9, row: 2, col: 4 }, // Dậu
  { chiIndex: 3, row: 3, col: 1 }, // Mão
  { chiIndex: 10, row: 3, col: 4 }, // Tuất
  { chiIndex: 2, row: 4, col: 1 }, // Dần
  { chiIndex: 1, row: 4, col: 2 }, // Sửu
  { chiIndex: 0, row: 4, col: 3 }, // Tý
  { chiIndex: 11, row: 4, col: 4 }, // Hợi
];

function PalaceCard({
  palace,
  isSelected,
  relationLabel,
  isTieuVan,
  isDaiVan,
  isLuuThaiTue,
  luuNienStars,
  monthNum,
  onSelect,
}: {
  palace: PalaceData;
  isSelected: boolean;
  relationLabel: string | null;
  isTieuVan: boolean;
  isDaiVan: boolean;
  isLuuThaiTue: boolean;
  luuNienStars: string[];
  monthNum?: number;
  onSelect: () => void;
}) {
  const majorStars = palace.stars.filter((s) => s.category === "CHINH_TINH");
  const truongSinhStar = palace.stars.find((s) => s.group === "TRUONG_SINH_RING");
  const keyMinorStars = palace.stars.filter(
    (s) =>
      s.category === "PHU_TINH" &&
      (s.group === "LUC_CAT" ||
        s.group === "LUC_SAT" ||
        s.code === "LOC_TON" ||
        s.code === "THIEN_MA" ||
        s.code === "DAO_HOA" ||
        s.code === "HONG_LOAN")
  );

  const primaryBrightness = majorStars[0]?.brightness;
  const primaryPill = primaryBrightness ? BRIGHTNESS_PILL[primaryBrightness] : null;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex min-h-[158px] flex-col justify-between rounded-xl border p-2 text-left transition cursor-pointer ${
        isSelected
          ? "border-[#F0C45A] bg-[#1C273D] shadow-[0_0_20px_rgba(240,196,90,0.2)]"
          : relationLabel
          ? "border-sky-400/50 bg-[#172338]"
          : "border-slate-700/70 bg-[#182235] hover:border-[#F0C45A]/50"
      }`}
    >
      {/* Header cung */}
      <div>
        <div className="flex items-center justify-between gap-1 border-b border-slate-700/60 pb-1">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wide text-[#F0C45A]">
              {palace.palaceName}
            </span>
            {palace.isMenh && (
              <span className="rounded bg-[#F0C45A] px-1 py-0.2 text-[9px] font-extrabold text-[#0B101B]">
                MỆNH
              </span>
            )}
            {palace.isThan && (
              <span className="rounded border border-[#F0C45A]/60 px-1 text-[9px] font-bold text-[#F0C45A]">
                THÂN
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold text-slate-400">
            {palace.canName.charAt(0)}.{palace.chiName}
          </span>
        </div>

        {/* Chính tinh */}
        <div className="mt-1.5 space-y-0.5 text-center">
          {majorStars.length === 0 ? (
            <p className="text-[10px] italic text-slate-500">Vô chính diệu</p>
          ) : (
            majorStars.map((star) => {
              const th = star.tuHoa ? TU_HOA_BADGE[star.tuHoa] : null;
              return (
                <div key={star.code} className="flex items-center justify-center gap-1">
                  <span className={`text-xs font-bold uppercase ${ELEMENT_COLORS[star.element]}`}>
                    {star.name}
                  </span>
                  {th && (
                    <span className={`rounded border px-1 text-[8px] font-bold ${th.cls}`}>
                      {th.label}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Phụ tinh 2 cột gọn */}
        {(keyMinorStars.length > 0 || luuNienStars.length > 0) && (
          <div className="mt-1.5 grid grid-cols-2 gap-x-1 gap-y-0.5 text-[10px]">
            {keyMinorStars.slice(0, 4).map((star) => (
              <span
                key={star.code}
                className={`truncate ${
                  star.group === "LUC_SAT"
                    ? "text-rose-300"
                    : star.group === "LUC_CAT"
                    ? "text-emerald-300"
                    : "text-slate-300"
                }`}
              >
                {star.name}
              </span>
            ))}
            {luuNienStars.slice(0, 2).map((ls) => (
              <span key={ls} className="truncate text-[#F0C45A]/80">
                {ls}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Pill độ sáng + Tuần/Triệt + Đại vận */}
      <div className="mt-1.5 space-y-1">
        {(palace.hasTuan || palace.hasTriet) && (
          <div className="flex justify-center gap-1">
            {palace.hasTuan && (
              <span className="rounded bg-slate-900 border border-slate-500 px-1.5 text-[8px] font-bold text-slate-200">
                Tuần
              </span>
            )}
            {palace.hasTriet && (
              <span className="rounded bg-rose-950 border border-rose-500/60 px-1.5 text-[8px] font-bold text-rose-200">
                Triệt
              </span>
            )}
          </div>
        )}

        {primaryPill && (
          <div
            className={`w-full rounded border py-0.5 text-center text-[9px] font-semibold ${primaryPill.cls}`}
          >
            {primaryPill.full}
          </div>
        )}

        <div className="flex items-center justify-between text-[9px] text-slate-400">
          <span>ĐV {palace.majorCycleStartAge}</span>
          <span className="truncate px-1">{truongSinhStar?.name}</span>
          <div className="flex items-center gap-0.5">
            {isDaiVan && <span className="text-sky-400 font-bold">ĐV</span>}
            {isTieuVan && <span className="text-amber-400 font-bold">TV</span>}
            {isLuuThaiTue && <span className="text-rose-400 font-bold">LTT</span>}
            {monthNum && <span>Th.{monthNum}</span>}
          </div>
        </div>
      </div>
    </button>
  );
}

export function TuViChartGrid({
  chart,
  compactMode = false,
}: {
  chart: TuViChartResult;
  compactMode?: boolean;
}) {
  const [selectedChi, setSelectedChi] = useState<number>(
    chart.menhChiIndex ?? 2
  );

  const selectedPalace = useMemo(
    () => chart.palaces.find((p) => p.chiIndex === selectedChi) ?? chart.palaces[0],
    [chart.palaces, selectedChi]
  );

  const getRelationLabel = (chiIndex: number): string | null => {
    if (chiIndex === selectedChi) return null;
    const diff = (chiIndex - selectedChi + 12) % 12;
    if (diff === 6) return "Xung chiếu";
    if (diff === 4 || diff === 8) return "Tam hợp";
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Cảnh báo nếu có */}
      {chart.warnings.filter((w) => w.severity === "WARNING").length > 0 && (
        <div className="space-y-2">
          {chart.warnings
            .filter((w) => w.severity === "WARNING")
            .map((w, idx) => (
              <div
                key={`${w.code}-${idx}`}
                className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{w.message}</span>
              </div>
            ))}
        </div>
      )}

      {chart.palaces.length === 0 ? (
        <div className="glass-card rounded-2xl p-6 text-sm text-slate-300">
          <div className="flex items-center gap-2 text-[#F0C45A] font-bold mb-2">
            <Info className="h-4 w-4" /> Chưa đủ giờ sinh để an 12 cung
          </div>
          <p>
            Năm Âm lịch: <strong className="text-white">{chart.yearCanName} {chart.yearChiName}</strong> · Bản Mệnh: <strong className="text-[#F0C45A]">{chart.napAm.name}</strong>
          </p>
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-3.5 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F0C45A]">
              <Globe className="h-4 w-4" />
              Lá Số Tử Vi 12 Cung
            </div>
            <span className="text-[11px] text-slate-400">
              Bấm vào từng cung để xem chi tiết
            </span>
          </div>

          {/* Desktop 4x4 grid */}
          <div className="hidden lg:grid lg:grid-cols-4 lg:gap-2">
            {GRID_POSITIONS.map(({ chiIndex, row, col }) => {
              const palace = chart.palaces.find((p) => p.chiIndex === chiIndex)!;
              const mIdx = chart.annualCycle?.monthlyChiIndices.indexOf(chiIndex);
              return (
                <div
                  key={chiIndex}
                  style={{ gridRowStart: row, gridColumnStart: col }}
                >
                  <PalaceCard
                    palace={palace}
                    isSelected={chiIndex === selectedChi}
                    relationLabel={getRelationLabel(chiIndex)}
                    isDaiVan={chart.annualCycle?.daiVanChiIndex === chiIndex}
                    isTieuVan={chart.annualCycle?.tieuVanChiIndex === chiIndex}
                    isLuuThaiTue={chart.annualCycle?.luuThaiTueChiIndex === chiIndex}
                    luuNienStars={chart.annualCycle?.luuNienStarsByChi[chiIndex] ?? []}
                    monthNum={mIdx !== undefined && mIdx >= 0 ? mIdx + 1 : undefined}
                    onSelect={() => setSelectedChi(chiIndex)}
                  />
                </div>
              );
            })}

            {/* Center Thiên Bàn 2x2 */}
            <div
              style={{ gridRow: "2 / span 2", gridColumn: "2 / span 2" }}
              className="flex flex-col justify-center rounded-xl border border-[#F0C45A]/45 bg-[#101726] p-4 shadow-inner"
            >
              <div className="border-b border-[#F0C45A]/25 pb-2 text-center">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#F0C45A]">
                  BẢN MỆNH:
                </div>
                <div className="text-sm font-extrabold uppercase text-white">
                  {chart.yearCanName} {chart.yearChiName} — {chart.yinYangLabel}
                </div>
              </div>

              <div className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Âm lịch:</span>
                  <span className="font-semibold text-white">
                    {String(chart.lunarDate.day).padStart(2, "0")}/
                    {String(chart.lunarDate.month).padStart(2, "0")}/
                    {chart.lunarDate.year}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Mệnh:</span>
                  <span className="font-semibold text-[#F0C45A]">{chart.napAm.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cục:</span>
                  <span className="font-semibold text-white">{chart.cuc.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Chủ Mệnh:</span>
                  <span className="font-semibold text-white">{chart.chuMenh ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Chủ Thân:</span>
                  <span className="font-semibold text-white">{chart.chuThan ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Thân cư:</span>
                  <span className="font-semibold text-white">{chart.thanCuPalaceName ?? "—"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet View */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:hidden">
            {chart.palaces.map((palace) => {
              const mIdx = chart.annualCycle?.monthlyChiIndices.indexOf(palace.chiIndex);
              return (
                <PalaceCard
                  key={palace.chiIndex}
                  palace={palace}
                  isSelected={palace.chiIndex === selectedChi}
                  relationLabel={getRelationLabel(palace.chiIndex)}
                  isDaiVan={chart.annualCycle?.daiVanChiIndex === palace.chiIndex}
                  isTieuVan={chart.annualCycle?.tieuVanChiIndex === palace.chiIndex}
                  isLuuThaiTue={chart.annualCycle?.luuThaiTueChiIndex === palace.chiIndex}
                  luuNienStars={chart.annualCycle?.luuNienStarsByChi[palace.chiIndex] ?? []}
                  monthNum={mIdx !== undefined && mIdx >= 0 ? mIdx + 1 : undefined}
                  onSelect={() => setSelectedChi(palace.chiIndex)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Chi tiết cung đang chọn (compact) */}
      {!compactMode && selectedPalace && (
        <div className="glass-card rounded-2xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-2.5">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-[#F0C45A]" />
              <h3 className="text-sm font-bold uppercase text-[#F0C45A]">
                Cung {selectedPalace.palaceName} ({selectedPalace.canName} {selectedPalace.chiName})
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Đại vận {selectedPalace.majorCycleStartAge}–{selectedPalace.majorCycleEndAge} tuổi
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {selectedPalace.stars.map((s: StarPlacement) => (
              <span
                key={s.code}
                className="rounded-lg border border-slate-700 bg-[#182235] px-2 py-1 text-[11px] text-slate-200"
              >
                <span className={ELEMENT_COLORS[s.element]}>{s.name}</span>
                {s.brightness ? ` (${BRIGHTNESS_PILL[s.brightness].short})` : ""}
                {s.tuHoa ? ` · ${TU_HOA_BADGE[s.tuHoa].label}` : ""}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
