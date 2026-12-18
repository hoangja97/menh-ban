/**
 * Thuật toán chuyển đổi Dương lịch <-> Âm lịch thiên văn (Lịch Việt Nam).
 * Dựa trên thuật toán thiên văn Jean Meeus (Astronomical Algorithms, 1998)
 * và chuẩn hóa lịch Việt Nam của TS. Hồ Ngọc Đức (múi giờ mặc định UTC+7).
 *
 * Đặc điểm:
 * - Tính trực tiếp điểm Sóc (New Moon) và Kinh độ Mặt Trời (Trung khí)
 * - Hỗ trợ chính xác năm nhuận âm lịch theo múi giờ truyền vào
 * - Phạm vi kiểm chứng: 1900 – 2100
 */

import { DIA_CHI, mod, THIEN_CAN } from "../tuvi/constants";
import { LunarDate, SolarDate } from "../tuvi/types";

const PI = Math.PI;

function INT(d: number): number {
  return Math.floor(d);
}

/**
 * Chuyển ngày Dương lịch (dd/mm/yy) sang số ngày Julius (Julian Day Number).
 */
export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    INT((153 * m + 2) / 5) +
    365 * y +
    INT(y / 4) -
    INT(y / 100) +
    INT(y / 400) -
    32045;
  if (jd < 2299161) {
    jd =
      dd +
      INT((153 * m + 2) / 5) +
      365 * y +
      INT(y / 4) -
      32083;
  }
  return jd;
}

/**
 * Chuyển số ngày Julius (JDN) về ngày Dương lịch.
 */
export function jdToDate(jd: number): SolarDate {
  let a: number;
  let b: number;
  let c: number;

  if (jd > 2299160) {
    a = jd + 32044;
    b = INT((4 * a + 3) / 146097);
    c = a - INT((b * 146097) / 4);
  } else {
    b = 0;
    c = jd + 32082;
  }
  const d = INT((4 * c + 3) / 1461);
  const e = c - INT((1461 * d) / 4);
  const m = INT((5 * e + 2) / 153);
  const day = e - INT((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * INT(m / 10);
  const year = b * 100 + d - 4800 + INT(m / 10);

  return { day, month, year };
}

/**
 * Tính thời điểm Sóc thứ k kể từ ngày 1/1/1900 (theo Jean Meeus, Astronomical Algorithms, Ch. 49).
 */
function newMoon(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 =
    2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 =
    Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M =
    359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr =
    306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F =
    21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

  let C1 =
    (0.1734 - 0.000393 * T) * Math.sin(M * dr) +
    0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 =
    C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 =
    C1 -
    0.0004 * Math.sin(dr * (2 * F - M)) -
    0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 =
    C1 +
    0.001 * Math.sin(dr * (2 * F - Mpr)) +
    0.0005 * Math.sin(dr * (2 * Mpr + M));

  let deltat: number;
  if (T < -11) {
    deltat =
      0.001 +
      0.000839 * T +
      0.0002261 * T2 -
      0.00000845 * T3 -
      0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }

  return Jd1 + C1 - deltat;
}

export function getNewMoonDay(k: number, timeZone: number): number {
  return INT(newMoon(k) + 0.5 + timeZone / 24);
}

/**
 * Kinh độ Mặt Trời (radian) tại thời điểm Julian jdn (Jean Meeus, Ch. 25).
 */
function sunLongitude(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL =
    DL +
    (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) +
    0.00029 * Math.sin(dr * 3 * M);
  let L = L0 + DL;
  L = L * dr;
  L = L - PI * 2 * INT(L / (PI * 2));
  return L;
}

/**
 * Xác định cung Hoàng đạo / Trung khí (0..11) tại 00:00 giờ địa phương của ngày JDN.
 */
export function getSunLongitudeSector(dayNumber: number, timeZone: number): number {
  return INT((sunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6);
}

/**
 * Tìm ngày bắt đầu tháng 11 Âm lịch (tháng chứa Đông Chí) của năm yy.
 */
export function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitudeSector(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

/**
 * Xác định vị trí tháng nhuận kể từ tháng 11 Âm lịch a11.
 */
export function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/**
 * Chuyển ngày Dương lịch sang Âm lịch theo múi giờ (mặc định UTC+7 Việt Nam).
 */
export function convertSolar2Lunar(
  dd: number,
  mm: number,
  yy: number,
  timeZone = 7
): LunarDate {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone);
  }
  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        isLeapMonth = true;
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth = lunarMonth - 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }

  return {
    day: lunarDay,
    month: lunarMonth,
    year: lunarYear,
    isLeapMonth,
    julianDayNumber: dayNumber,
  };
}

/**
 * Chuyển ngày Âm lịch sang Dương lịch theo múi giờ (mặc định UTC+7 Việt Nam).
 * Nếu chọn tháng nhuận nhưng năm đó không có tháng nhuận tương ứng sẽ ném lỗi rõ ràng.
 */
export function convertLunar2Solar(
  lunarDay: number,
  lunarMonth: number,
  lunarYear: number,
  isLeapMonth = false,
  timeZone = 7
): SolarDate {
  let a11: number;
  let b11: number;
  if (lunarMonth < 11) {
    a11 = getLunarMonth11(lunarYear - 1, timeZone);
    b11 = getLunarMonth11(lunarYear, timeZone);
  } else {
    a11 = getLunarMonth11(lunarYear, timeZone);
    b11 = getLunarMonth11(lunarYear + 1, timeZone);
  }
  const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = lunarMonth - 11;
  if (off < 0) {
    off += 12;
  }
  if (b11 - a11 > 365) {
    const leapOff = getLeapMonthOffset(a11, timeZone);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) {
      leapMonth += 12;
    }
    if (isLeapMonth && lunarMonth !== leapMonth) {
      throw new Error(
        `Năm Âm lịch ${lunarYear} không có tháng ${lunarMonth} nhuận (tháng nhuận của năm này là tháng ${leapMonth}).`
      );
    } else if (isLeapMonth || off >= leapOff) {
      off += 1;
    }
  } else if (isLeapMonth) {
    throw new Error(`Năm Âm lịch ${lunarYear} không phải là năm nhuận.`);
  }

  const monthStart = getNewMoonDay(k + off, timeZone);
  const nextMonthStart = getNewMoonDay(k + off + 1, timeZone);
  const monthLength = nextMonthStart - monthStart;
  if (lunarDay < 1 || lunarDay > monthLength) {
    throw new Error(
      `Tháng ${lunarMonth}${isLeapMonth ? " nhuận" : ""} năm Âm lịch ${lunarYear} chỉ có ${monthLength} ngày.`
    );
  }

  return jdToDate(monthStart + lunarDay - 1);
}

/**
 * Kiểm tra năm Âm lịch có tháng nhuận không; trả về số tháng nhuận (1..12) hoặc null.
 */
export function getLeapMonthOfLunarYear(
  lunarYear: number,
  timeZone = 7
): number | null {
  const a11 = getLunarMonth11(lunarYear - 1, timeZone);
  const b11 = getLunarMonth11(lunarYear, timeZone);
  if (b11 - a11 <= 365) {
    // Also check if leap month falls in month 11/12 of lunarYear
    const a11Next = getLunarMonth11(lunarYear, timeZone);
    const b11Next = getLunarMonth11(lunarYear + 1, timeZone);
    if (b11Next - a11Next > 365) {
      const leapOffNext = getLeapMonthOffset(a11Next, timeZone);
      const lm = leapOffNext - 2;
      if (lm === 11 || lm === 12 || lm <= 0) {
        return lm <= 0 ? lm + 12 : lm;
      }
    }
    return null;
  }
  const leapOff = getLeapMonthOffset(a11, timeZone);
  let leapMonth = leapOff - 2;
  if (leapMonth <= 0) {
    leapMonth += 12;
  }
  return leapMonth;
}

/**
 * Can Chi của ngày dựa theo JDN (chuẩn lịch Việt Nam).
 * Kiểm chứng: 01/01/2000 (JDN 2451545) -> Mậu Ngọ: (2451545+9)%10=4 (Mậu), (2451545+1)%12=6 (Ngọ).
 */
export function getDayCanChi(jdn: number): {
  canIndex: number;
  chiIndex: number;
  label: string;
} {
  const canIndex = mod(jdn + 9, 10);
  const chiIndex = mod(jdn + 1, 12);
  return {
    canIndex,
    chiIndex,
    label: `${THIEN_CAN[canIndex]} ${DIA_CHI[chiIndex]}`,
  };
}

/**
 * Can Chi của tháng Âm lịch (theo Ngũ Hổ Độn: tháng Giêng luôn là Dần).
 */
export function getMonthCanChi(
  lunarYear: number,
  lunarMonth: number
): { canIndex: number; chiIndex: number; label: string } {
  const yearCan = mod(lunarYear + 6, 10);
  const canDan = mod((yearCan % 5) * 2 + 2, 10);
  const canIndex = mod(canDan + (lunarMonth - 1), 10);
  const chiIndex = mod(2 + (lunarMonth - 1), 12);
  return {
    canIndex,
    chiIndex,
    label: `${THIEN_CAN[canIndex]} ${DIA_CHI[chiIndex]}`,
  };
}

/**
 * Can Chi của giờ sinh theo Ngũ Thử Độn (từ Thiên Can ngày sinh).
 */
export function getHourCanChi(
  dayCanIndex: number,
  hourChiIndex: number
): { canIndex: number; chiIndex: number; label: string } {
  const canTy = mod((dayCanIndex % 5) * 2, 10);
  const canIndex = mod(canTy + hourChiIndex, 10);
  return {
    canIndex,
    chiIndex: hourChiIndex,
    label: `${THIEN_CAN[canIndex]} ${DIA_CHI[hourChiIndex]}`,
  };
}

export function isValidSolarDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return false;
  }
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}
