import { LunarDate, NightZiRule, ValidationWarning } from './types';

export interface LunarCalendarProvider {
  solarToLunar(year: number, month: number, day: number, tzOffsetHours: number): LunarDate;
}

/**
 * Quy đổi giờ (0..23) sang Địa Chi (0=Tý .. 11=Hợi).
 * - 23:00..23:59 -> Tý (0)
 * - 00:00..00:59 -> Tý (0)
 * - 01:00..02:59 -> Sửu (1)
 * ...
 * - 21:00..22:59 -> Hợi (11)
 */
export function getHourChiIndex(hour: number): number {
  if (hour < 0 || hour > 23 || !Number.isInteger(hour)) {
    throw new RangeError(`Giờ sinh không hợp lệ: ${hour}. Yêu cầu số nguyên 0..23.`);
  }
  if (hour === 23) return 0;
  return Math.floor((hour + 1) / 2);
}

/**
 * Kiểm tra giờ sinh cận ranh giới (cách mốc chuyển giờ <= 15 phút)
 * và xử lý quy ước Dạ Tý (23:00..23:59).
 */
export function evaluateBirthTime(
  hour: number | undefined,
  minute: number | undefined,
  nightZiRule: NightZiRule
): {
  hourChiIndex: number | null;
  shouldAdvanceSolarDay: boolean;
  warnings: ValidationWarning[];
} {
  const warnings: ValidationWarning[] = [];

  if (hour === undefined) {
    return { hourChiIndex: null, shouldAdvanceSolarDay: false, warnings };
  }

  const hourChiIndex = getHourChiIndex(hour);
  const min = minute ?? 0;

  // Các mốc chuyển giờ là các giờ lẻ: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23
  const isBeforeBoundary = hour % 2 === 0 && min >= 45;
  const isAfterBoundary = hour % 2 === 1 && min <= 15;

  if (minute !== undefined && (isBeforeBoundary || isAfterBoundary)) {
    warnings.push({
      code: 'BOUNDARY_HOUR',
      severity: 'WARNING',
      message:
        'Giờ sinh nằm gần ranh giới chuyển cung giờ (±15 phút). Bạn nên đối chiếu cả hai lá số ở giờ liền kề.',
    });
  }

  const isNightZi = hour === 23;
  if (isNightZi) {
    warnings.push({
      code: 'NIGHT_ZI_TRANSITION',
      severity: 'INFO',
      message:
        nightZiRule === 'NEXT_DAY'
          ? 'Sinh trong khung Dạ Tý (23:00–23:59): hệ thống đang tính sang ngày hôm sau theo quy ước phổ biến của Tử Vi Nam Phái.'
          : 'Sinh trong khung Dạ Tý (23:00–23:59): hệ thống đang giữ nguyên ngày hiện tại theo cấu hình bạn chọn.',
    });
  }

  return {
    hourChiIndex,
    shouldAdvanceSolarDay: isNightZi && nightZiRule === 'NEXT_DAY',
    warnings,
  };
}

export function addOneSolarDay(year: number, month: number, day: number): {
  year: number;
  month: number;
  day: number;
} {
  const d = new Date(Date.UTC(year, month - 1, day + 1));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}
