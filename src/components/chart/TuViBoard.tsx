"use client";

import { Eye, Info, Layers, Printer, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { getStarGlossaryEntry } from "@/lib/data/starCatalog";
import {
  BRIGHTNESS_LABELS,
  ELEMENT_LABELS,
  mod,
  PALACE_GRID_POSITIONS,
} from "@/lib/tuvi/constants";
import { PalaceData, StarPlacement, TuViChart } from "@/lib/tuvi/types";

interface TuViBoardProps {
  chart: TuViChart;
}

function getElementClass(element: StarPlacement["element"]): string {
  return `el-${element}`;
}

function TuHoaPill({ tag }: { tag: "loc" | "quyen" | "khoa" | "ky" }) {
  const map = {
    loc: { label: "Lộc", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/35" },
    quyen: { label: "Quyền", cls: "bg-amber-500/20 text-amber-300 border-amber-400/35" },
    khoa: { label: "Khoa", cls: "bg-sky-500/20 text-sky-300 border-sky-400/35" },
    ky: { label: "Kỵ", cls: "bg-rose-500/20 text-rose-300 border-rose-400/35" },
  }[tag];
  return (
    <span className={`ml-1 inline-block rounded border px-1 text-[10px] font-semibold ${map.cls}`}>
      {map.label}
    </span>
  );
}

export function TuViBoard({ chart }: TuViBoardProps) {
  const [selectedChi, setSelectedChi] = useState<number>(chart.menhChi);
  const [showLuuNien, setShowLuuNien] = useState<boolean>(true);
  const [mobileFilter, setMobileFilter] = useState<"all" | "core" | "cycles">("all");
  const [detailOpen, setDetailOpen] = useState<boolean>(false);

  const relatedChis = useMemo(() => {
    const opp = mod(selectedChi + 6, 12);
    const tri1 = mod(selectedChi + 4, 12);
    const tri2 = mod(selectedChi + 8, 12);
    return { self: selectedChi, opp, tri1, tri2 };
  }, [selectedChi]);

  const selectedPalace = chart.palaces[selectedChi];
  const { daiVan, tieuVan, luuNien } = chart.annualCycle;

  const filteredMobilePalaces = useMemo(() => {
    const ordered = [...chart.palaces].sort((a, b) => a.daiVanStartAge - b.daiVanStartAge);
    if (mobileFilter === "core") {
      return ordered.filter((p) =>
        ["menh", "quan_loc", "tai_bach", "thien_di", "phu_the", "phuc_duc"].includes(p.palaceKey)
      );
    }
    if (mobileFilter === "cycles") {
      return ordered.filter(
        (p) =>
          p.chiIndex === daiVan?.palaceChi ||
          p.chiIndex === tieuVan.palaceChi ||
          p.chiIndex === luuNien.palaceChi
      );
    }
    return ordered;
  }, [chart.palaces, mobileFilter, daiVan, tieuVan, luuNien]);

  function renderPalaceCell(palace: PalaceData, isGrid = true) {
    const isSelected = palace.chiIndex === relatedChis.self;
    const isOpposite = palace.chiIndex === relatedChis.opp;
    const isTamHop =
      palace.chiIndex === relatedChis.tri1 || palace.chiIndex === relatedChis.tri2;

    const isDaiVanHere = daiVan?.palaceChi === palace.chiIndex;
    const isTieuVanHere = tieuVan.palaceChi === palace.chiIndex;
    const isLuuNienHere = luuNien.palaceChi === palace.chiIndex;

    const transitStars = showLuuNien
      ? luuNien.transitStarsByChi[palace.chiIndex] ?? []
      : [];

    const catAux = palace.auxStars.filter(
      (s) => s.nature === "cat" && s.group !== "vong_trang_sinh"
    );
    const hungAux = palace.auxStars.filter(
      (s) => s.nature !== "cat" && s.group !== "vong_trang_sinh"
    );
    const trangSinh = palace.auxStars.find((s) => s.group === "vong_trang_sinh");

    let borderClass = "border-[#d4af37]/20 bg-[#10182b]/95 hover:border-[#d4af37]/50";
    if (isSelected) {
      borderClass =
        "border-[#e8cf7a] bg-[#182442] ring-1 ring-[#d4af37]/60 shadow-[0_0_24px_rgba(212,175,55,0.16)]";
    } else if (isOpposite || isTamHop) {
      borderClass = "border-sky-400/45 bg-[#131f39]";
    }

    return (
      <button
        key={palace.chiIndex}
        type="button"
        onClick={() => {
          setSelectedChi(palace.chiIndex);
          setDetailOpen(true);
        }}
        className={`group relative flex flex-col justify-between rounded-xl border p-2.5 text-left transition ${borderClass} ${
          isGrid ? "min-h-[205px]" : "w-full"
        }`}
      >
        {/* Top header: Can Chi + Palace Name + Đại vận age */}
        <div>
          <div className="flex items-start justify-between gap-1 border-b border-white/10 pb-1.5">
            <div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-serif-display text-xs font-bold uppercase tracking-wide text-[#f3e09f]">
                  {palace.palaceName}
                </span>
                {palace.isThan && (
                  <span className="rounded bg-[#d4af37]/25 px-1.5 py-0.5 text-[10px] font-bold text-[#f3e09f]">
                    THÂN
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#8f9bb6]">{palace.canChi}</div>
            </div>

            <div className="text-right">
              <div className="text-[11px] font-semibold text-[#cbd5e1]">
                {palace.daiVanStartAge}–{palace.daiVanEndAge}t
              </div>
              {isOpposite && (
                <span className="text-[9px] font-medium text-sky-300">Đối cung</span>
              )}
              {isTamHop && (
                <span className="text-[9px] font-medium text-sky-300">Tam hợp</span>
              )}
            </div>
          </div>

          {/* 14 Chính tinh */}
          <div className="mt-2 space-y-0.5">
            {palace.mainStars.length > 0 ? (
              palace.mainStars.map((star) => (
                <div
                  key={star.id}
                  className="flex flex-wrap items-center justify-between gap-1 text-xs font-bold"
                >
                  <span className={`font-serif-display ${getElementClass(star.element)}`}>
                    {star.name}
                    {star.tuHoaTags?.map((t) => (
                      <TuHoaPill key={t} tag={t} />
                    ))}
                  </span>
                  <span className="rounded bg-white/8 px-1 text-[10px] font-semibold text-[#cbd5e1]">
                    {BRIGHTNESS_LABELS[star.brightness].short}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-[11px] italic text-[#7f8ba6]">Vô Chính Diệu</div>
            )}
          </div>

          {/* Phụ tinh chia 2 cột Cát / Hung-Trung tính */}
          <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-0.5 text-[11px] leading-snug">
            <div className="space-y-0.5">
              {catAux.slice(0, 6).map((s) => (
                <div key={s.id} className="truncate text-emerald-200/90">
                  {s.name}
                  {s.tuHoaTags?.map((t) => (
                    <TuHoaPill key={t} tag={t} />
                  ))}
                </div>
              ))}
            </div>
            <div className="space-y-0.5 text-right">
              {hungAux.slice(0, 6).map((s) => (
                <div
                  key={s.id}
                  className={`truncate ${
                    s.group === "sat_tinh" || s.id === "hoa_ky"
                      ? "font-medium text-rose-300"
                      : "text-[#aeb8ce]"
                  }`}
                >
                  {s.name}
                </div>
              ))}
            </div>
          </div>

          {/* Sao lưu năm xem */}
          {transitStars.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1 border-t border-dashed border-white/10 pt-1">
              {transitStars.slice(0, 4).map((s) => (
                <span
                  key={s.id}
                  className="rounded bg-indigo-500/20 px-1 py-0.5 text-[9px] font-medium text-indigo-200"
                >
                  {s.name}
                </span>
              ))}
              {transitStars.length > 4 && (
                <span className="text-[9px] text-indigo-300">+{transitStars.length - 4}</span>
              )}
            </div>
          )}
        </div>

        {/* Bottom footer: Tuần/Triệt + Tràng Sinh + Vận trình badges */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-white/8 pt-1.5 text-[10px]">
          <div className="flex flex-wrap items-center gap-1">
            {palace.tuanKhong && (
              <span className="rounded border border-amber-400/40 bg-amber-500/20 px-1 font-semibold text-amber-200">
                TUẦN
              </span>
            )}
            {palace.trietKhong && (
              <span className="rounded border border-rose-400/40 bg-rose-500/20 px-1 font-semibold text-rose-200">
                TRIỆT
              </span>
            )}
            {isDaiVanHere && (
              <span className="rounded bg-[#d4af37]/25 px-1 font-semibold text-[#f3e09f]">
                ĐV
              </span>
            )}
            {isTieuVanHere && (
              <span className="rounded bg-teal-500/25 px-1 font-semibold text-teal-200">
                TV
              </span>
            )}
            {isLuuNienHere && (
              <span className="rounded bg-indigo-500/30 px-1 font-semibold text-indigo-200">
                LN
              </span>
            )}
          </div>
          {trangSinh && <span className="text-[#8f9bb6]">{trangSinh.name}</span>}
        </div>
      </button>
    );
  }

  return (
    <div className="space-y-5">
      {/* Thanh công cụ lá số */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d4af37]/20 bg-[#10182b]/90 px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-[#cbd5e1]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8cf7a]" /> Cung đang chọn
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Tam phương tứ chính
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-[#d4af37]/25 px-1 font-semibold text-[#f3e09f]">ĐV</span> Đại vận
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-teal-500/25 px-1 font-semibold text-teal-200">TV</span> Tiểu vận
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-indigo-500/30 px-1 font-semibold text-indigo-200">LN</span> Lưu niên
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLuuNien((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition ${
              showLuuNien
                ? "border-indigo-400/45 bg-indigo-500/20 text-indigo-200"
                : "border-white/15 bg-white/5 text-[#aeb8ce]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Sao Lưu {chart.annualCycle.targetYear}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1.5 font-medium text-[#e8cf7a] hover:bg-[#d4af37]/20"
          >
            <Printer className="h-3.5 w-3.5" />
            In / Lưu PDF
          </button>
        </div>
      </div>

      {/* DESKTOP / TABLET: Lưới 4x4 truyền thống */}
      <div className="hidden lg:grid lg:grid-cols-4 lg:gap-2.5">
        {/* Render exact 4x4 grid cells */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => {
            // Center 2x2 Thiên Bàn panel rendered once at (1,1)
            if ((row === 1 || row === 2) && (col === 1 || col === 2)) {
              if (row === 1 && col === 1) {
                return (
                  <div
                    key="thien-ban"
                    className="celestial-card col-span-2 row-span-2 flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#d4af37]/25 pb-3">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
                            MỆNH BÀN • THIÊN BÀN
                          </div>
                          <h2 className="font-serif-display mt-1 text-2xl font-bold text-[#f4f1ea]">
                            {chart.displayName}
                          </h2>
                        </div>
                        <div className="rounded-lg border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1.5 text-right">
                          <div className="text-xs font-bold text-[#f3e09f]">
                            {chart.yinYangLabel}
                          </div>
                          <div className="text-[11px] text-[#aeb8ce]">
                            Đại vận đi {chart.daiVanDirection === "thuan" ? "Thuận" : "Nghịch"}
                          </div>
                        </div>
                      </div>

                      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                        <div>
                          <dt className="text-[#8f9bb6]">Dương lịch</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            {String(chart.solarDate.day).padStart(2, "0")}/
                            {String(chart.solarDate.month).padStart(2, "0")}/{chart.solarDate.year}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Âm lịch</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            {String(chart.lunarDate.day).padStart(2, "0")}/
                            {String(chart.lunarDate.month).padStart(2, "0")}
                            {chart.lunarDate.isLeapMonth ? " (nhuận)" : ""}/{chart.lunarDate.year}{" "}
                            ({chart.yearCanChi})
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Giờ sinh</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            Giờ {chart.hourChiName} ({chart.hourRangeLabel})
                            {!chart.isComplete && (
                              <span className="ml-1 text-amber-300">(giả định)</span>
                            )}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Can Chi Tứ Trụ</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            {chart.yearCanChi} • {chart.monthCanChi} • {chart.dayCanChi}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Ngũ hành Bản mệnh</dt>
                          <dd className="font-semibold text-[#e8cf7a]">
                            {chart.napAmName} ({ELEMENT_LABELS[chart.banMenhElement]})
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Cục</dt>
                          <dd className="font-semibold text-[#e8cf7a]">{chart.cucName}</dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Cung Mệnh / Thân</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            Mệnh {chart.palaces[chart.menhChi].canChi} • Thân cư{" "}
                            {chart.thanPalaceName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#8f9bb6]">Mệnh chủ / Thân chủ</dt>
                          <dd className="font-medium text-[#f4f1ea]">
                            {chart.menhChu} / {chart.thanChu}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-3 space-y-1 rounded-xl border border-white/10 bg-[#080d1a]/75 p-3 text-[11px] text-[#cbd5e1]">
                        <div>• {chart.menhCucRelation}</div>
                        <div>• {chart.amDuongThuanNghichLy}</div>
                        <div>
                          • Tứ Hóa năm sinh: <span className="text-emerald-300">Lộc ({chart.tuHoaByYear.loc})</span>,{" "}
                          <span className="text-amber-300">Quyền ({chart.tuHoaByYear.quyen})</span>,{" "}
                          <span className="text-sky-300">Khoa ({chart.tuHoaByYear.khoa})</span>,{" "}
                          <span className="text-rose-300">Kỵ ({chart.tuHoaByYear.ky})</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                      <div className="text-[#aeb8ce]">
                        Năm {chart.annualCycle.targetYear} ({chart.annualCycle.targetYearCanChi},{" "}
                        {chart.annualCycle.lunarAge}t): ĐV{" "}
                        <strong className="text-[#f3e09f]">{daiVan?.palaceName ?? "-"}</strong> • TV{" "}
                        <strong className="text-teal-200">{tieuVan.chiName}</strong> • LN{" "}
                        <strong className="text-indigo-200">{luuNien.chiName}</strong>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[#d4af37]">
                        <Eye className="h-3.5 w-3.5" /> Bấm cung xem chi tiết
                      </span>
                    </div>
                  </div>
                );
              }
              return null;
            }

            const pos = PALACE_GRID_POSITIONS.find((p) => p.row === row && p.col === col);
            if (!pos) return null;
            return renderPalaceCell(chart.palaces[pos.chiIndex], true);
          })
        )}
      </div>

      {/* MOBILE: Thiên Bàn tóm tắt + danh sách cung có bộ lọc */}
      <div className="space-y-4 lg:hidden">
        <div className="celestial-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#d4af37]">
                THIÊN BÀN
              </div>
              <h2 className="font-serif-display text-xl font-bold text-[#f4f1ea]">
                {chart.displayName}
              </h2>
            </div>
            <span className="rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-1 text-xs font-semibold text-[#f3e09f]">
              {chart.yinYangLabel}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#cbd5e1]">
            <div>Bản mệnh: <strong className="text-[#e8cf7a]">{chart.napAmName}</strong></div>
            <div>Cục: <strong className="text-[#e8cf7a]">{chart.cucName}</strong></div>
            <div>Âm lịch: {chart.lunarDate.day}/{chart.lunarDate.month}/{chart.lunarDate.year} ({chart.yearCanChi})</div>
            <div>Giờ: {chart.hourChiName} • Thân cư {chart.thanPalaceName}</div>
          </div>
        </div>

        <div className="flex gap-2">
          {[
            { id: "all" as const, label: "Tất cả 12 cung" },
            { id: "core" as const, label: "Cung trọng tâm" },
            { id: "cycles" as const, label: "ĐV / TV / LN" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setMobileFilter(f.id)}
              className={`flex-1 rounded-lg border px-2.5 py-2 text-xs font-medium ${
                mobileFilter === f.id
                  ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3e09f]"
                  : "border-white/12 bg-[#0f172a] text-[#aeb8ce]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {filteredMobilePalaces.map((p) => renderPalaceCell(p, false))}
        </div>
      </div>

      {/* Bảng chi tiết cung đang chọn */}
      <div className="celestial-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
              <Sparkles className="h-3.5 w-3.5" />
              Chi tiết cung đang chọn
            </div>
            <h3 className="font-serif-display mt-1 text-2xl font-bold text-[#f4f1ea]">
              Cung {selectedPalace.palaceName} — {selectedPalace.canChi}
              {selectedPalace.isThan && (
                <span className="ml-2 rounded bg-[#d4af37]/20 px-2 py-0.5 font-sans text-xs font-semibold text-[#f3e09f]">
                  Đồng cung Thân
                </span>
              )}
            </h3>
            <p className="mt-1 text-xs text-[#aeb8ce]">
              Đại vận: {selectedPalace.daiVanStartAge}–{selectedPalace.daiVanEndAge} tuổi • Tam
              phương tứ chính: {chart.palaces[relatedChis.tri1].palaceName},{" "}
              {chart.palaces[relatedChis.tri2].palaceName}, đối cung{" "}
              {chart.palaces[relatedChis.opp].palaceName}.
            </p>
          </div>
          {detailOpen && (
            <button
              type="button"
              onClick={() => setDetailOpen(false)}
              className="rounded-lg border border-white/15 p-1.5 text-[#aeb8ce] hover:text-white lg:hidden"
              aria-label="Đóng chi tiết"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* Chính tinh & Giải thích dễ hiểu */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
              Chính tinh tọa thủ
            </h4>
            {selectedPalace.mainStars.length > 0 ? (
              selectedPalace.mainStars.map((star) => {
                const entry = getStarGlossaryEntry(star.id);
                return (
                  <div
                    key={star.id}
                    className="rounded-xl border border-white/10 bg-[#090e1a]/75 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-serif-display text-base font-bold ${getElementClass(star.element)}`}>
                        {star.name}
                        {star.tuHoaTags?.map((t) => (
                          <TuHoaPill key={t} tag={t} />
                        ))}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-[#cbd5e1]">
                        {BRIGHTNESS_LABELS[star.brightness].full} • Hành {ELEMENT_LABELS[star.element]}
                      </span>
                    </div>
                    {entry && (
                      <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">
                        {entry.plainMeaning}
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl border border-white/10 bg-[#090e1a]/75 p-4 text-xs leading-relaxed text-[#cbd5e1]">
                <div className="font-semibold text-[#f3e09f]">Cung Vô Chính Diệu</div>
                <p className="mt-1">
                  Cung này không có Chính tinh trực tiếp tọa thủ. Theo quy tắc Tử Vi Nam Phái, hãy
                  tham chiếu Chính tinh từ cung đối diện{" "}
                  <strong>
                    {chart.palaces[relatedChis.opp].palaceName} (
                    {chart.palaces[relatedChis.opp].canChi})
                  </strong>
                  :{" "}
                  {chart.palaces[relatedChis.opp].mainStars.map((s) => s.name).join(", ") ||
                    "Không có"}
                  .
                </p>
              </div>
            )}
          </div>

          {/* Phụ tinh & Sao Lưu */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
              Phụ tinh &amp; Các yếu tố tại cung
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedPalace.auxStars.map((s) => (
                <span
                  key={s.id}
                  title={getStarGlossaryEntry(s.id)?.plainMeaning ?? s.name}
                  className={`rounded-lg border px-2.5 py-1 text-xs ${
                    s.group === "tu_hoa"
                      ? "border-[#d4af37]/45 bg-[#d4af37]/15 font-semibold text-[#f3e09f]"
                      : s.group === "sat_tinh"
                        ? "border-rose-400/35 bg-rose-500/12 text-rose-200"
                        : s.group === "cat_tinh"
                          ? "border-emerald-400/30 bg-emerald-500/12 text-emerald-200"
                          : "border-white/12 bg-white/5 text-[#cbd5e1]"
                  }`}
                >
                  {s.name}
                </span>
              ))}
            </div>

            {(selectedPalace.tuanKhong || selectedPalace.trietKhong) && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  Cung này chịu tác động của{" "}
                  <strong>
                    {[
                      selectedPalace.tuanKhong ? "Tuần Trung Không Vong" : null,
                      selectedPalace.trietKhong ? "Triệt Lộ Không Vong" : null,
                    ]
                      .filter(Boolean)
                      .join(" và ")}
                  </strong>
                  . Trong chiêm nghiệm thực tế, điều này gợi ý nhịp khởi đầu thường cần thêm thời
                  gian ổn định hoặc giúp tiết chế bớt tính gắt của các sát tinh đồng cung.
                </div>
              </div>
            )}

            {(luuNien.transitStarsByChi[selectedPalace.chiIndex]?.length ?? 0) > 0 && (
              <div className="rounded-xl border border-indigo-400/25 bg-indigo-950/35 p-3 text-xs">
                <div className="font-semibold text-indigo-200">
                  Sao Lưu năm {chart.annualCycle.targetYear} ({chart.annualCycle.targetYearCanChi})
                  nhập cung này:
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {luuNien.transitStarsByChi[selectedPalace.chiIndex].map((s) => (
                    <span
                      key={s.id}
                      className="rounded bg-indigo-500/25 px-2 py-0.5 text-[11px] text-indigo-100"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
