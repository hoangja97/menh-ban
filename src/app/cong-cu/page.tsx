"use client";

import { useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  Car,
  Compass,
  DoorOpen,
  FileSignature,
  HeartHandshake,
  Home,
  PlaneTakeoff,
  Scale,
  Sparkles,
  Store,
} from "lucide-react";
import { calculateCanLuong } from "@tuvi-engine/advanced-rules";
import { DIA_CHI, THIEN_CAN } from "@tuvi-engine/constants";
import { getYearCanIndex, getYearChiIndex } from "@tuvi-engine/core-calculator";
import {
  analyzeAuspiciousDay,
  checkCoupleCompatibility,
  checkHouseBuildingAge,
  type DayPurpose,
} from "@tuvi-engine/tools-calculator";
import { convertSolarToLunar } from "@tuvi-engine/vietnamese-calendar";

type ToolId =
  | DayPurpose
  | "DOI_NGAY"
  | "TUOI_VO_CHONG"
  | "TUOI_LAM_NHA"
  | "CAN_XUONG";

const DAY_TOOLS: Array<{ id: ToolId; label: string; icon: typeof Calendar }> = [
  { id: "LICH_NGAY_TOT", label: "Lịch ngày tốt", icon: CalendarCheck },
  { id: "DOI_NGAY", label: "Đổi ngày âm dương", icon: Calendar },
  { id: "XUAT_HANH", label: "Xem ngày xuất hành", icon: PlaneTakeoff },
  { id: "CUOI_HOI", label: "Xem ngày cưới hỏi", icon: HeartHandshake },
  { id: "MUA_NHA", label: "Xem ngày mua nhà", icon: Home },
  { id: "KHAI_TRUONG", label: "Xem ngày khai trương", icon: Store },
  { id: "KHOI_CONG", label: "Xem ngày khởi công", icon: Building2 },
  { id: "NHAP_TRACH", label: "Xem ngày nhập trạch", icon: DoorOpen },
  { id: "KY_HOP_DONG", label: "Xem ngày ký hợp đồng", icon: FileSignature },
  { id: "MUA_TAI_SAN", label: "Xem ngày mua tài sản", icon: Car },
];

const AGE_TOOLS: Array<{ id: ToolId; label: string; icon: typeof Scale }> = [
  { id: "TUOI_VO_CHONG", label: "Xem tuổi vợ chồng", icon: HeartHandshake },
  { id: "TUOI_LAM_NHA", label: "Xem tuổi làm nhà", icon: Briefcase },
  { id: "CAN_XUONG", label: "Cân xương tính số", icon: Scale },
];

export default function CongCuPage() {
  const [activeTool, setActiveTool] = useState<ToolId>("LICH_NGAY_TOT");

  // State cho các công cụ Xem Ngày & Đổi Ngày
  const [day, setDay] = useState(18);
  const [month, setMonth] = useState(12);
  const [year, setYear] = useState(2026);

  // State cho Xem tuổi vợ chồng
  const [spouseYear1, setSpouseYear1] = useState(1995);
  const [spouseYear2, setSpouseYear2] = useState(1997);

  // State cho Xem tuổi làm nhà
  const [houseBirthYear, setHouseBirthYear] = useState(1990);
  const [houseTargetYear, setHouseTargetYear] = useState(2026);

  // State cho Cân xương
  const [clYear, setClYear] = useState(1990);
  const [clMonth, setClMonth] = useState(1);
  const [clDay, setClDay] = useState(1);
  const [clHourChi, setClHourChi] = useState(0);

  const isDayPurpose =
    activeTool !== "DOI_NGAY" &&
    activeTool !== "TUOI_VO_CHONG" &&
    activeTool !== "TUOI_LAM_NHA" &&
    activeTool !== "CAN_XUONG";

  const dayAnalysis = isDayPurpose
    ? analyzeAuspiciousDay(year, month, day, activeTool)
    : null;
  const lunarConverted = convertSolarToLunar(year, month, day, 7);
  const coupleResult = checkCoupleCompatibility(spouseYear1, spouseYear2);
  const houseResult = checkHouseBuildingAge(houseBirthYear, houseTargetYear);
  const canLuong = calculateCanLuong(
    getYearCanIndex(clYear),
    getYearChiIndex(clYear),
    clMonth,
    clDay,
    clHourChi
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> Mở Khóa 13/13 Công Cụ · Không Giới Hạn Lượt
          </span>
          <h1 className="font-serif-display mt-2 text-3xl font-bold gradient-text-genz sm:text-4xl">
            Công Cụ Tử Vi, Xem Ngày & Xem Tuổi
          </h1>
        </div>
      </div>

      {/* Bộ chọn 13 công cụ */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
        <div>
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-widest text-amber-300">
            XEM NGÀY (10 Công Cụ)
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {DAY_TOOLS.map(({ id, label, icon: Icon }) => {
              const active = activeTool === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTool(id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-fuchsia-400 bg-violet-500/25 text-white shadow-sm"
                      : "border-white/10 bg-black/25 text-slate-300 hover:border-violet-400/40 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span className="truncate">{label}</span>
                  </span>
                  <span className="shrink-0 text-[10px] text-emerald-300">Free</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-widest text-cyan-300">
            XEM TUỔI (3 Công Cụ)
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {AGE_TOOLS.map(({ id, label, icon: Icon }) => {
              const active = activeTool === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTool(id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-fuchsia-400 bg-violet-500/25 text-white shadow-sm"
                      : "border-white/10 bg-black/25 text-slate-300 hover:border-violet-400/40 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                    <span>{label}</span>
                  </span>
                  <span className="shrink-0 text-[10px] text-emerald-300">Free</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Khu vực tính toán chi tiết theo công cụ đang chọn */}
      <div className="glass-card rounded-3xl p-6 space-y-5">
        {(isDayPurpose || activeTool === "DOI_NGAY") && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <h2 className="font-serif-display text-2xl font-bold text-white">
                {[...DAY_TOOLS].find((t) => t.id === activeTool)?.label}
              </h2>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value) || 1)}
                  className="w-16 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-sm text-white"
                />
                <span className="text-slate-400">/</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={month}
                  onChange={(e) => setMonth(Number(e.target.value) || 1)}
                  className="w-16 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-sm text-white"
                />
                <span className="text-slate-400">/</span>
                <input
                  type="number"
                  min={1900}
                  max={2100}
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value) || 2026)}
                  className="w-24 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-sm text-white"
                />
              </div>
            </div>

            {activeTool === "DOI_NGAY" ? (
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <div className="text-xs text-slate-400">Ngày Âm lịch tương ứng (UTC+7):</div>
                <div className="mt-1 text-2xl font-bold text-amber-300">
                  {String(lunarConverted.day).padStart(2, "0")}/
                  {String(lunarConverted.month).padStart(2, "0")}/
                  {lunarConverted.year}
                  {lunarConverted.isLeapMonth ? " (Tháng Nhuận)" : ""}
                </div>
                <div className="mt-1 text-sm text-slate-200">
                  Năm {THIEN_CAN[getYearCanIndex(lunarConverted.year)]}{" "}
                  {DIA_CHI[getYearChiIndex(lunarConverted.year)]}
                </div>
              </div>
            ) : (
              dayAnalysis && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="text-[11px] text-slate-400">Ngày Âm Lịch</div>
                      <div className="mt-1 text-sm font-bold text-white">
                        {dayAnalysis.lunarDate}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="text-[11px] text-slate-400">Can Chi Ngày</div>
                      <div className="mt-1 text-sm font-bold text-amber-300">
                        {dayAnalysis.dayCanChi}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="text-[11px] text-slate-400">Trực & Đánh giá</div>
                      <div className="mt-1 text-sm font-bold text-emerald-300">
                        Trực {dayAnalysis.trucName} · {dayAnalysis.rating}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="text-[11px] text-slate-400">Tuổi Xung</div>
                      <div className="mt-1 text-sm font-bold text-rose-300">
                        {dayAnalysis.conflictAge}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-200">{dayAnalysis.summary}</p>

                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-violet-300">
                      6 Khung Giờ Hoàng Đạo Trong Ngày
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {dayAnalysis.goodHours.map((gh) => (
                        <span
                          key={gh}
                          className="rounded-lg border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 text-xs text-violet-100"
                        >
                          {gh}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 text-xs">
                    <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/20 p-4">
                      <div className="mb-1.5 font-bold uppercase text-emerald-300">
                        Nên làm
                      </div>
                      <ul className="space-y-1 text-slate-200">
                        {dayAnalysis.shouldDo.map((s, i) => (
                          <li key={i}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-rose-500/25 bg-rose-950/20 p-4">
                      <div className="mb-1.5 font-bold uppercase text-rose-300">
                        Lưu ý / Tránh
                      </div>
                      <ul className="space-y-1 text-slate-200">
                        {dayAnalysis.shouldAvoid.map((s, i) => (
                          <li key={i}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            )}
          </>
        )}

        {activeTool === "TUOI_VO_CHONG" && (
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-bold text-white">
              Xem Tuổi Vợ Chồng (Tam Hợp & Ngũ Hành Nạp Âm)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">Năm sinh người thứ nhất</label>
                <input
                  type="number"
                  min={1940}
                  max={2030}
                  value={spouseYear1}
                  onChange={(e) => setSpouseYear1(Number(e.target.value) || 1995)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">Năm sinh người thứ hai</label>
                <input
                  type="number"
                  min={1940}
                  max={2030}
                  value={spouseYear2}
                  onChange={(e) => setSpouseYear2(Number(e.target.value) || 1997)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-lg font-bold text-amber-300">
                  Mức độ hòa hợp: {coupleResult.score}/100 ({coupleResult.rating})
                </span>
              </div>
              <div className="text-xs text-slate-300">
                • {coupleResult.person1} <br />• {coupleResult.person2}
              </div>
              <ul className="space-y-1 pt-2 text-xs text-slate-200">
                {coupleResult.details.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTool === "TUOI_LAM_NHA" && (
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-bold text-white">
              Xem Tuổi Làm Nhà (Kim Lâu · Hoang Ốc · Tam Tai)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">Năm sinh gia chủ (Âm lịch)</label>
                <input
                  type="number"
                  min={1940}
                  max={2025}
                  value={houseBirthYear}
                  onChange={(e) => setHouseBirthYear(Number(e.target.value) || 1990)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">Năm dự kiến xây dựng</label>
                <input
                  type="number"
                  min={2020}
                  max={2050}
                  value={houseTargetYear}
                  onChange={(e) => setHouseTargetYear(Number(e.target.value) || 2026)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-slate-400">Kim Lâu ({houseResult.nominalAge} tuổi mụ)</div>
                <div className="mt-1 text-sm font-bold text-amber-300">{houseResult.kimLauStatus}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-slate-400">Hoang Ốc</div>
                <div className="mt-1 text-sm font-bold text-violet-200">{houseResult.hoangOcName}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-slate-400">Tam Tai</div>
                <div className="mt-1 text-sm font-bold text-cyan-200">{houseResult.tamTaiStatus}</div>
              </div>
            </div>
            <div className="rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4 text-sm font-semibold text-white">
              Kết luận: {houseResult.verdict}
            </div>
          </div>
        )}

        {activeTool === "CAN_XUONG" && (
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-bold text-white">
              Cân Xương Tính Số (Cân Lượng Chỉ)
            </h2>
            <div className="grid gap-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs text-slate-400">Năm Âm lịch</label>
                <input
                  type="number"
                  min={1900}
                  max={2100}
                  value={clYear}
                  onChange={(e) => setClYear(Number(e.target.value) || 1990)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">Tháng Âm</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={clMonth}
                  onChange={(e) => setClMonth(Number(e.target.value) || 1)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">Ngày Âm</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={clDay}
                  onChange={(e) => setClDay(Number(e.target.value) || 1)}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">Giờ sinh</label>
                <select
                  value={clHourChi}
                  onChange={(e) => setClHourChi(Number(e.target.value))}
                  className="w-full rounded-xl border border-white/15 bg-[#0F0C24] px-3 py-2 text-sm text-white"
                >
                  {DIA_CHI.map((chi, idx) => (
                    <option key={chi} value={idx}>
                      Giờ {chi}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-amber-300">
                  {canLuong.luong} lượng {canLuong.chi} chỉ
                </span>
                <span className="rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-0.5 text-xs font-semibold text-white">
                  {canLuong.rating}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {canLuong.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
