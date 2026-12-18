"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Calendar, Clock, Compass, Info, Sparkles } from "lucide-react";
import type {
  CalendarType,
  GenderRule,
  NightZiRule,
  TimeCertainty,
  TuHoaSchool,
} from "@tuvi-engine/types";

export function BirthInputForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [gender, setGender] = useState<GenderRule>("MALE");
  const [calendarType, setCalendarType] = useState<CalendarType>("SOLAR");
  const [day, setDay] = useState(27);
  const [month, setMonth] = useState(1);
  const [year, setYear] = useState(1990);
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(30);
  const [timeCertainty, setTimeCertainty] = useState<TimeCertainty>("EXACT");
  const [nightZiRule, setNightZiRule] = useState<NightZiRule>("NEXT_DAY");
  const [tuHoaSchool, setTuHoaSchool] = useState<TuHoaSchool>("NAM_PHAI");
  const [targetYear, setTargetYear] = useState(2026);

  const isBoundaryHour =
    timeCertainty !== "UNKNOWN" &&
    ((hour % 2 === 0 && minute >= 45) || (hour % 2 === 1 && minute <= 15));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      gender,
      calendarType,
      year: String(year),
      month: String(month),
      day: String(day),
      timeCertainty,
      nightZiRule,
      tuHoaSchool,
      targetYear: String(targetYear),
    });
    if (displayName.trim()) params.set("name", displayName.trim());
    if (calendarType === "LUNAR" && isLeapMonth) params.set("isLeapMonth", "1");
    if (timeCertainty !== "UNKNOWN") {
      params.set("hour", String(hour));
      params.set("minute", String(minute));
    }
    router.push(`/la-so?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card rounded-3xl p-5 sm:p-7 shadow-2xl shadow-violet-950/40"
    >
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
            <Compass className="h-4 w-4" />
          </div>
          <h2 className="font-serif-display text-xl font-bold text-white">
            Thông tin lập lá số
          </h2>
        </div>
        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-200">
          UTC+7
        </span>
      </div>

      {/* Chọn nhanh mẫu thử */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="text-slate-400">Thử nhanh:</span>
        {[
          { label: "Canh Ngọ 1990", y: 1990, m: 1, d: 27, h: 0, min: 30, g: "MALE" as GenderRule },
          { label: "Giáp Tuất 1994", y: 1994, m: 5, d: 18, h: 9, min: 15, g: "FEMALE" as GenderRule },
          { label: "Canh Thìn 2000", y: 2000, m: 8, d: 12, h: 14, min: 0, g: "MALE" as GenderRule },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setDisplayName(`Mẫu ${preset.label}`);
              setCalendarType("SOLAR");
              setYear(preset.y);
              setMonth(preset.m);
              setDay(preset.d);
              setHour(preset.h);
              setMinute(preset.min);
              setGender(preset.g);
              setTimeCertainty("EXACT");
            }}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-slate-300 transition hover:border-violet-400/50 hover:text-white cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Tên / Biệt danh (không bắt buộc)
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="VD: Minh Anh"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Giới tính (Âm Dương)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { val: "MALE", label: "Nam" },
                { val: "FEMALE", label: "Nữ" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setGender(opt.val)}
                className={`rounded-xl border py-2.5 text-sm font-semibold transition cursor-pointer ${
                  gender === opt.val
                    ? "border-violet-400 bg-violet-500/25 text-white shadow-sm"
                    : "border-white/10 bg-black/30 text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <div>
          <label className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Calendar className="h-3.5 w-3.5" /> Lịch
          </label>
          <select
            value={calendarType}
            onChange={(e) => setCalendarType(e.target.value as CalendarType)}
            className="w-full rounded-xl border border-white/10 bg-[#0F0C24] px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          >
            <option value="SOLAR">Dương lịch</option>
            <option value="LUNAR">Âm lịch</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Ngày
          </label>
          <input
            type="number"
            min={1}
            max={31}
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            required
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Tháng
          </label>
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            required
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Năm
          </label>
          <input
            type="number"
            min={1900}
            max={2100}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            required
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>
      </div>

      {calendarType === "LUNAR" && (
        <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={isLeapMonth}
            onChange={(e) => setIsLeapMonth(e.target.checked)}
            className="h-4 w-4 rounded accent-violet-400"
          />
          Đây là tháng nhuận Âm lịch
        </label>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Clock className="h-3.5 w-3.5" /> Giờ sinh
          </label>
          <select
            value={timeCertainty}
            onChange={(e) => setTimeCertainty(e.target.value as TimeCertainty)}
            className="w-full rounded-xl border border-white/10 bg-[#0F0C24] px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          >
            <option value="EXACT">Rõ giờ sinh</option>
            <option value="UNCERTAIN">Chưa chắc chắn</option>
            <option value="UNKNOWN">Không nhớ giờ sinh</option>
          </select>
        </div>

        {timeCertainty !== "UNKNOWN" && (
          <>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Giờ (0–23)
              </label>
              <input
                type="number"
                min={0}
                max={23}
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Phút (0–59)
              </label>
              <input
                type="number"
                min={0}
                max={59}
                value={minute}
                onChange={(e) => setMinute(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
              />
            </div>
          </>
        )}
      </div>

      {!compact && (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Quy ước Dạ Tý
            </label>
            <select
              value={nightZiRule}
              onChange={(e) => setNightZiRule(e.target.value as NightZiRule)}
              className="w-full rounded-xl border border-white/10 bg-[#0F0C24] px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
            >
              <option value="NEXT_DAY">Sang ngày hôm sau</option>
              <option value="SAME_DAY">Giữ nguyên ngày</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Trường phái Tứ Hóa
            </label>
            <select
              value={tuHoaSchool}
              onChange={(e) => setTuHoaSchool(e.target.value as TuHoaSchool)}
              className="w-full rounded-xl border border-white/10 bg-[#0F0C24] px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
            >
              <option value="NAM_PHAI">Nam Phái</option>
              <option value="TRUNG_CHAU">Trung Châu</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Năm xem vận
            </label>
            <input
              type="number"
              min={1900}
              max={2100}
              value={targetYear}
              onChange={(e) => setTargetYear(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      {timeCertainty === "UNKNOWN" && (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            Khi chọn <strong>Không nhớ giờ sinh</strong>, hệ thống không đoán bừa 12 cung mà chỉ hiển thị Can Chi năm sinh và Nạp Âm.
          </p>
        </div>
      )}

      {isBoundaryHour && (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-xs text-cyan-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
          <p>
            Giờ sinh <strong>{String(hour).padStart(2, "0")}:{String(minute).padStart(2, "0")}</strong> nằm sát mốc chuyển cung giờ (±15 phút). Nên xem thêm giờ liền kề.
          </p>
        </div>
      )}

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.01] cursor-pointer"
      >
        <Sparkles className="h-4 w-4" />
        Lập lá số ngay
      </button>
    </form>
  );
}
