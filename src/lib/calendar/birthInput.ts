import { DIA_CHI, HOUR_CHI_RANGES } from "../tuvi/constants";
import { BirthInput, InputWarning, LunarDate, SolarDate } from "../tuvi/types";
import {
  convertLunar2Solar,
  convertSolar2Lunar,
  isValidSolarDate,
  jdFromDate,
  jdToDate,
} from "./lunar";

export interface NormalizedBirthData {
  input: BirthInput;
  displayName: string;
  solarDate: SolarDate;
  lunarDate: LunarDate;
  /** Ngày Âm lịch hiệu lực dùng để an sao (có tính đến quy ước Dạ Tý 23:00–23:59) */
  effectiveLunarDate: LunarDate;
  hourChiIndex: number | null;
  hourChiName: string;
  hourRangeLabel: string;
  /** Nếu thiếu giờ sinh và không có giờ giả định, isComplete = false */
  isComplete: boolean;
  warnings: InputWarning[];
}

/**
 * Chuyển giờ đồng hồ (0..23) sang Địa Chi giờ (0=Tý..11=Hợi).
 * 23:00–00:59 -> Tý (0), 01:00–02:59 -> Sửu (1), ..., 21:00–22:59 -> Hợi (11).
 */
export function clockHourToChiIndex(hour: number): number {
  if (hour === 23 || hour === 0) return 0;
  return Math.floor((hour + 1) / 2);
}

/**
 * Kiểm tra hợp lệ và chuẩn hóa toàn bộ thông tin ngày giờ sinh.
 * Sinh đầy đủ cảnh báo minh bạch khi:
 * - Không nhớ giờ sinh
 * - Không chắc chắn giờ sinh
 * - Sinh vào khung Dạ Tý (23:00–23:59)
 * - Sinh vào tháng nhuận Âm lịch
 */
export function normalizeBirthInput(raw: BirthInput): NormalizedBirthData {
  const warnings: InputWarning[] = [];

  if (raw.gender !== "male" && raw.gender !== "female") {
    throw new Error("Giới tính lập lá số phải là 'male' (Nam) hoặc 'female' (Nữ).");
  }
  if (raw.calendarType !== "solar" && raw.calendarType !== "lunar") {
    throw new Error("Loại lịch phải là Dương lịch ('solar') hoặc Âm lịch ('lunar').");
  }
  if (raw.year < 1900 || raw.year > 2100) {
    throw new Error("Hệ thống hỗ trợ tra cứu lịch thiên văn chính xác trong giai đoạn 1900 – 2100.");
  }
  if (raw.timezoneOffset < -12 || raw.timezoneOffset > 14) {
    throw new Error("Múi giờ không hợp lệ (chỉ chấp nhận từ UTC-12 đến UTC+14).");
  }

  let solarDate: SolarDate;
  let lunarDate: LunarDate;

  if (raw.calendarType === "solar") {
    if (!isValidSolarDate(raw.year, raw.month, raw.day)) {
      throw new Error(
        `Ngày Dương lịch ${raw.day}/${raw.month}/${raw.year} không hợp lệ.`
      );
    }
    solarDate = { year: raw.year, month: raw.month, day: raw.day };
    lunarDate = convertSolar2Lunar(
      raw.day,
      raw.month,
      raw.year,
      raw.timezoneOffset
    );
  } else {
    if (raw.month < 1 || raw.month > 12 || raw.day < 1 || raw.day > 30) {
      throw new Error("Ngày/tháng Âm lịch không hợp lệ.");
    }
    solarDate = convertLunar2Solar(
      raw.day,
      raw.month,
      raw.year,
      Boolean(raw.isLeapMonth),
      raw.timezoneOffset
    );
    const jdn = jdFromDate(solarDate.day, solarDate.month, solarDate.year);
    lunarDate = {
      year: raw.year,
      month: raw.month,
      day: raw.day,
      isLeapMonth: Boolean(raw.isLeapMonth),
      julianDayNumber: jdn,
    };
  }

  let hourChiIndex: number | null = null;
  let isComplete = true;
  let effectiveLunarDate: LunarDate = lunarDate;

  if (raw.hourStatus === "unknown") {
    if (
      typeof raw.hourChiOverride === "number" &&
      raw.hourChiOverride >= 0 &&
      raw.hourChiOverride <= 11
    ) {
      hourChiIndex = raw.hourChiOverride;
      isComplete = false;
      warnings.push({
        code: "MISSING_BIRTH_HOUR",
        severity: "critical",
        title: "Chưa có giờ sinh xác thực — đang xem chế độ giờ giả định",
        message: `Bạn chọn không nhớ giờ sinh. Lá số hiện đang giả định giờ ${DIA_CHI[hourChiIndex]} (${HOUR_CHI_RANGES[hourChiIndex].label}) để tham khảo. Cung Mệnh, Cung Thân, Cục và vị trí 14 Chính tinh sẽ thay đổi hoàn toàn nếu giờ sinh thực tế khác.`,
      });
    } else {
      // Fallback to Tý (0) ONLY for preview structural rendering while explicitly flagging isComplete = false
      hourChiIndex = 0;
      isComplete = false;
      warnings.push({
        code: "MISSING_BIRTH_HOUR",
        severity: "critical",
        title: "Thiếu giờ sinh — không thể chốt chính xác Cung Mệnh & 12 Cung",
        message:
          "Trong Tử Vi Đẩu Số, giờ sinh quyết định trực tiếp vị trí Cung Mệnh, Cung Thân, Cục và toàn bộ vị trí sao. Hiện hệ thống hiển thị bản xem thử theo giờ Tý (00:00) kèm cảnh báo; bạn có thể chuyển thử từng khung giờ để đối chiếu.",
      });
    }
  } else {
    if (
      typeof raw.hourChiOverride === "number" &&
      raw.hourChiOverride >= 0 &&
      raw.hourChiOverride <= 11
    ) {
      hourChiIndex = raw.hourChiOverride;
    } else {
      const h = raw.hour;
      if (typeof h !== "number" || !Number.isInteger(h) || h < 0 || h > 23) {
        throw new Error("Giờ sinh phải là số nguyên từ 0 đến 23.");
      }
      if (
        raw.minute !== undefined &&
        raw.minute !== null &&
        (!Number.isInteger(raw.minute) || raw.minute < 0 || raw.minute > 59)
      ) {
        throw new Error("Phút sinh phải là số nguyên từ 0 đến 59.");
      }
      hourChiIndex = clockHourToChiIndex(h);

      // Quy ước Dạ Tý (23:00–23:59): Trong Tử Vi Nam Phái chuẩn, sang 23:00 đã bước sang giờ Tý của ngày Âm lịch hôm sau.
      if (h === 23) {
        const nextSolar = jdToDate(lunarDate.julianDayNumber + 1);
        effectiveLunarDate = convertSolar2Lunar(
          nextSolar.day,
          nextSolar.month,
          nextSolar.year,
          raw.timezoneOffset
        );
        warnings.push({
          code: "LATE_TY_ROLLOVER",
          severity: "info",
          title: "Quy ước giờ Dạ Tý (23:00 – 23:59)",
          message: `Theo quy ước Nam Phái phổ biến, khung 23:00–23:59 đã bước sang giờ Tý của ngày Âm lịch kế tiếp (${effectiveLunarDate.day}/${effectiveLunarDate.month}/${effectiveLunarDate.year} Âm lịch). Nếu bạn theo quy ước giữ nguyên ngày cũ, hãy cân nhắc đối chiếu cả hai lá số.`,
        });
      }
    }

    if (raw.hourStatus === "uncertain") {
      const prevChi = (hourChiIndex + 11) % 12;
      const nextChi = (hourChiIndex + 1) % 12;
      warnings.push({
        code: "UNCERTAIN_BIRTH_HOUR",
        severity: "warning",
        title: "Giờ sinh chưa chắc chắn hoàn toàn",
        message: `Vì giờ sinh có sai số, bạn nên đối chiếu thêm với khung giờ liền trước (giờ ${DIA_CHI[prevChi]}) và liền sau (giờ ${DIA_CHI[nextChi]}) để kiểm chứng mức độ tương đồng với thực tế bản thân.`,
      });
    }
  }

  if (effectiveLunarDate.isLeapMonth) {
    warnings.push({
      code: "LEAP_MONTH_CONVENTION",
      severity: "info",
      title: "Sinh vào tháng nhuận Âm lịch",
      message: `Ngày sinh rơi vào tháng ${effectiveLunarDate.month} nhuận năm ${effectiveLunarDate.year} Âm lịch. Hệ thống áp dụng quy ước Nam Phái phổ biến: giữ nguyên số tháng ${effectiveLunarDate.month} khi an Mệnh và phụ tinh theo tháng (một số nhánh phái chia nửa đầu/nửa sau tháng nhuận).`,
    });
  }

  const rangeInfo = HOUR_CHI_RANGES[hourChiIndex ?? 0];
  const displayName = raw.displayName?.trim() || "Ẩn danh";

  return {
    input: {
      ...raw,
      displayName: raw.displayName?.trim() || undefined,
      birthPlace: raw.birthPlace?.trim() || undefined,
    },
    displayName,
    solarDate,
    lunarDate,
    effectiveLunarDate,
    hourChiIndex,
    hourChiName: rangeInfo.chiName,
    hourRangeLabel: rangeInfo.label,
    isComplete,
    warnings,
  };
}
