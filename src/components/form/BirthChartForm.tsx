"use client";

import { AlertTriangle, Calendar, CheckCircle2, Clock, Globe2, Loader2, Shield, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { HOUR_CHI_RANGES } from "@/lib/tuvi/constants";
import { CalendarType, Gender, HourStatus } from "@/lib/tuvi/types";

interface BirthChartFormProps {
  variant?: "quick" | "full";
}

const TIMEZONES = [
  { offset: 7, label: "UTC+7 — Việt Nam, Thái Lan, Campuchia" },
  { offset: 8, label: "UTC+8 — Singapore, Malaysia, Đài Loan, Úc (Perth)" },
  { offset: 9, label: "UTC+9 — Nhật Bản, Hàn Quốc" },
  { offset: 10, label: "UTC+10 — Úc (Sydney, Melbourne)" },
  { offset: 0, label: "UTC+0 — Anh (London)" },
  { offset: 1, label: "UTC+1 — Pháp, Đức, Châu Âu (CET)" },
  { offset: -5, label: "UTC-5 — Mỹ (Bờ Đông — New York)" },
  { offset: -8, label: "UTC-8 — Mỹ (Bờ Tây — California)" },
];

export function BirthChartForm({ variant = "full" }: BirthChartFormProps) {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  const [displayName, setDisplayName] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [calendarType, setCalendarType] = useState<CalendarType>("solar");
  const [day, setDay] = useState<number>(15);
  const [month, setMonth] = useState<number>(8);
  const [year, setYear] = useState<number>(1995);
  const [isLeapMonth, setIsLeapMonth] = useState(false);

  const [hourStatus, setHourStatus] = useState<HourStatus>("exact");
  const [hour, setHour] = useState<number>(9);
  const [minute, setMinute] = useState<number>(30);
  const [timezoneOffset, setTimezoneOffset] = useState<number>(7);
  const [birthPlace, setBirthPlace] = useState("Việt Nam");
  const [viewYear, setViewYear] = useState<number>(currentYear);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedHourChi =
    hourStatus === "unknown"
      ? "Chưa rõ (sẽ hiển thị cảnh báo & chế độ đối chiếu)"
      : (() => {
          const idx = hour === 23 || hour === 0 ? 0 : Math.floor((hour + 1) / 2);
          const item = HOUR_CHI_RANGES[idx];
          return `Giờ ${item.chiName} (${item.label})`;
        })();

  function handlePreSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (year < 1900 || year > 2100) {
      setError("Vui lòng chọn năm sinh trong khoảng 1900 – 2100.");
      return;
    }
    if (variant === "full") {
      setConfirmOpen(true);
    } else {
      void submitChart();
    }
  }

  async function submitChart() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/charts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: displayName.trim() || undefined,
          gender,
          calendarType,
          year: Number(year),
          month: Number(month),
          day: Number(day),
          isLeapMonth: calendarType === "lunar" ? isLeapMonth : false,
          hour: hourStatus === "unknown" ? null : Number(hour),
          minute: hourStatus === "unknown" ? null : Number(minute),
          hourStatus,
          timezoneOffset: Number(timezoneOffset),
          birthPlace: birthPlace.trim() || undefined,
          viewYear: Number(viewYear),
          persist: true,
        }),
      });

      const data = (await res.json()) as { id?: string; error?: string };
      if (!res.ok || !data.id) {
        setError(data.error ?? "Không thể lập lá số. Vui lòng kiểm tra lại ngày giờ sinh.");
        setConfirmOpen(false);
        return;
      }

      router.push(`/la-so/${data.id}`);
    } catch {
      setError("Lỗi kết nối tới máy chủ tính toán. Vui lòng thử lại.");
      setConfirmOpen(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handlePreSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#aeb8ce]">
              Họ và tên hoặc bí danh <span className="text-[#7f8ba6] normal-case">(không bắt buộc)</span>
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Để trống nếu muốn lập ẩn danh"
              maxLength={80}
              className="input-celestial w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#aeb8ce]">
              Giới tính theo quy ước lập lá số
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { value: "male" as Gender, label: "Nam mệnh" },
                { value: "female" as Gender, label: "Nữ mệnh" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGender(opt.value)}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                    gender === opt.value
                      ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3e09f]"
                      : "border-white/15 bg-[#090e1a]/70 text-[#aeb8ce] hover:border-white/30"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loại lịch + Ngày / Tháng / Năm */}
        <div className="rounded-xl border border-white/10 bg-[#0b1222]/70 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
              <Calendar className="h-3.5 w-3.5" />
              Ngày tháng năm sinh
            </span>
            <div className="inline-flex rounded-lg border border-white/15 bg-[#080d1a] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setCalendarType("solar");
                  setIsLeapMonth(false);
                }}
                className={`rounded-md px-3 py-1 font-medium transition ${
                  calendarType === "solar"
                    ? "bg-[#d4af37] text-[#090e1a]"
                    : "text-[#aeb8ce] hover:text-white"
                }`}
              >
                Dương lịch
              </button>
              <button
                type="button"
                onClick={() => setCalendarType("lunar")}
                className={`rounded-md px-3 py-1 font-medium transition ${
                  calendarType === "lunar"
                    ? "bg-[#d4af37] text-[#090e1a]"
                    : "text-[#aeb8ce] hover:text-white"
                }`}
              >
                Âm lịch
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs text-[#aeb8ce]">Ngày</label>
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="input-celestial w-full px-3 py-2.5 text-sm"
              >
                {Array.from({ length: calendarType === "lunar" ? 30 : 31 }, (_, i) => i + 1).map(
                  (d) => (
                    <option key={d} value={d}>
                      Ngày {d}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#aeb8ce]">Tháng</label>
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="input-celestial w-full px-3 py-2.5 text-sm"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    Tháng {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#aeb8ce]">Năm</label>
              <input
                type="number"
                min={1900}
                max={2100}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="input-celestial w-full px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          {calendarType === "lunar" && (
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-[#cbd5e1]">
              <input
                type="checkbox"
                checked={isLeapMonth}
                onChange={(e) => setIsLeapMonth(e.target.checked)}
                className="h-4 w-4 accent-[#d4af37]"
              />
              Sinh vào tháng nhuận Âm lịch (hệ thống sẽ kiểm tra tính hợp lệ của năm nhuận)
            </label>
          )}
        </div>

        {/* Giờ sinh & Độ chắc chắn */}
        <div className="rounded-xl border border-white/10 bg-[#0b1222]/70 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#e8cf7a]">
              <Clock className="h-3.5 w-3.5" />
              Giờ sinh &amp; Mức độ chắc chắn
            </span>
            <span className="text-xs text-[#aeb8ce]">{selectedHourChi}</span>
          </div>

          <div className="mb-3 grid gap-2 sm:grid-cols-3">
            {[
              { value: "exact" as HourStatus, label: "Nhớ chính xác giờ sinh" },
              { value: "uncertain" as HourStatus, label: "Không chắc chắn giờ sinh" },
              { value: "unknown" as HourStatus, label: "Không nhớ giờ sinh" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setHourStatus(opt.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  hourStatus === opt.value
                    ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3e09f]"
                    : "border-white/12 bg-[#080d1a]/70 text-[#aeb8ce] hover:border-white/25"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {hourStatus !== "unknown" ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#aeb8ce]">Giờ (0 – 23h)</label>
                <select
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  className="input-celestial w-full px-3 py-2.5 text-sm"
                >
                  {Array.from({ length: 24 }, (_, h) => h).map((h) => {
                    const chiIdx = h === 23 || h === 0 ? 0 : Math.floor((h + 1) / 2);
                    return (
                      <option key={h} value={h}>
                        {String(h).padStart(2, "0")}:00 – {String(h).padStart(2, "0")}:59 (Giờ{" "}
                        {HOUR_CHI_RANGES[chiIdx].chiName})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#aeb8ce]">
                  Phút sinh <span className="text-[#7f8ba6]">(nếu biết)</span>
                </label>
                <select
                  value={minute}
                  onChange={(e) => setMinute(Number(e.target.value))}
                  className="input-celestial w-full px-3 py-2.5 text-sm"
                >
                  {Array.from({ length: 60 }, (_, m) => m).map((m) => (
                    <option key={m} value={m}>
                      {String(m).padStart(2, "0")} phút
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <p>
                Tử Vi Đẩu Số phụ thuộc trực tiếp vào giờ sinh để xác định Cung Mệnh và 14 Chính
                tinh. Bạn vẫn có thể tiếp tục để xem bản tham khảo kèm cảnh báo và đổi thử 12
                khung giờ ngay trên trang lá số.
              </p>
            </div>
          )}

          {hourStatus === "uncertain" && (
            <p className="mt-2.5 text-xs text-amber-200/90">
              Gợi ý: Sau khi lập lá số, bạn có thể nhấn nút đối chiếu nhanh giờ liền trước và liền
              sau để kiểm chứng.
            </p>
          )}
        </div>

        {/* Nơi sinh, múi giờ và năm xem (chỉ hiện đầy đủ ở trang Lập lá số) */}
        {variant === "full" && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#aeb8ce]">
                <Globe2 className="h-3.5 w-3.5 text-[#d4af37]" />
                Múi giờ nơi sinh
              </label>
              <select
                value={timezoneOffset}
                onChange={(e) => setTimezoneOffset(Number(e.target.value))}
                className="input-celestial w-full px-3 py-2.5 text-sm"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.offset} value={tz.offset}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#aeb8ce]">
                Nơi sinh <span className="text-[#7f8ba6] normal-case">(tùy chọn)</span>
              </label>
              <input
                type="text"
                value={birthPlace}
                onChange={(e) => setBirthPlace(e.target.value)}
                placeholder="VD: Hà Nội, TP.HCM..."
                maxLength={100}
                className="input-celestial w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#aeb8ce]">
                Năm xem vận trình
              </label>
              <input
                type="number"
                min={1900}
                max={2100}
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="input-celestial w-full px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-950/50 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs text-[#aeb8ce]">
            <Shield className="h-4 w-4 shrink-0 text-[#d4af37]" />
            <span>Dữ liệu được lưu riêng tư cục bộ và có thể xóa vĩnh viễn bất kỳ lúc nào.</span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm shadow-lg disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Đang tính toán lá số...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                {variant === "full" ? "Kiểm tra & Lập lá số" : "Lập lá số ngay"}
              </>
            )}
          </button>
        </div>
      </form>

      {/* Modal xác nhận thông tin trước khi lập lá số (trang đầy đủ) */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="celestial-card w-full max-w-lg rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-[#e8cf7a]">
              <CheckCircle2 className="h-5 w-5" />
              <h3 className="font-serif-display text-xl font-semibold text-[#f4f1ea]">
                Xác nhận thông tin trước khi lập lá số
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[#aeb8ce]">
              Một sai lệch nhỏ ở ngày, loại lịch hoặc khung giờ có thể thay đổi hoàn toàn vị trí 12 cung.
            </p>

            <dl className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#080d1a]/80 p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Tên / Bí danh:</dt>
                <dd className="font-medium text-[#f4f1ea]">{displayName.trim() || "Ẩn danh"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Giới tính:</dt>
                <dd className="font-medium text-[#f4f1ea]">
                  {gender === "male" ? "Nam mệnh" : "Nữ mệnh"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Ngày sinh:</dt>
                <dd className="font-medium text-[#f4f1ea]">
                  {String(day).padStart(2, "0")}/{String(month).padStart(2, "0")}/{year} (
                  {calendarType === "solar"
                    ? "Dương lịch"
                    : `Âm lịch${isLeapMonth ? " — tháng nhuận" : ""}`}
                  )
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Giờ sinh:</dt>
                <dd className="text-right font-medium text-[#f4f1ea]">
                  {hourStatus === "unknown"
                    ? "Không nhớ giờ sinh"
                    : `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} — ${selectedHourChi}`}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Nơi sinh / Múi giờ:</dt>
                <dd className="font-medium text-[#f4f1ea]">
                  {birthPlace || "Không nhập"} (UTC{timezoneOffset >= 0 ? `+${timezoneOffset}` : timezoneOffset})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#aeb8ce]">Năm xem vận trình:</dt>
                <dd className="font-medium text-[#e8cf7a]">{viewYear}</dd>
              </div>
            </dl>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={loading}
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm text-[#cbd5e1] hover:bg-white/5"
              >
                Chỉnh sửa lại
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void submitChart()}
                className="btn-gold inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Xác nhận &amp; Lập lá số
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
