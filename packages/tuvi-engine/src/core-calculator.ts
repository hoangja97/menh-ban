import { CUC_BY_ELEMENT, NAP_AM_TABLE } from './constants';
import { CucValue, FiveElement, GenderRule, YinYang } from './types';

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** Can năm sinh từ năm Âm lịch (Giáp = 0..Quý = 9). */
export function getYearCanIndex(lunarYear: number): number {
  return mod(lunarYear + 6, 10);
}

/** Chi năm sinh từ năm Âm lịch (Tý = 0..Hợi = 11). */
export function getYearChiIndex(lunarYear: number): number {
  return mod(lunarYear + 8, 12);
}

/** Âm Dương năm sinh theo Thiên Can. */
export function getYinYang(yearCanIndex: number): YinYang {
  return yearCanIndex % 2 === 0 ? 'YANG' : 'YIN';
}

/** Chiều đi Đại Vận: Dương Nam / Âm Nữ (+1), Âm Nam / Dương Nữ (-1). */
export function getMajorCycleDirection(yinYang: YinYang, gender: GenderRule): 1 | -1 {
  const isForward =
    (yinYang === 'YANG' && gender === 'MALE') ||
    (yinYang === 'YIN' && gender === 'FEMALE');
  return isForward ? 1 : -1;
}

/**
 * Tính chỉ số trong Lục Thập Hoa Giáp (0 = Giáp Tý .. 59 = Quý Hợi)
 * bằng Định lý số dư Trung Hoa: tìm x in [0..59] sao cho x ≡ can (mod 10) và x ≡ chi (mod 12).
 */
export function getSexagenaryIndex(canIndex: number, chiIndex: number): number {
  if (canIndex % 2 !== chiIndex % 2) {
    throw new Error(`Tổ hợp Can (${canIndex}) - Chi (${chiIndex}) không tồn tại trong 60 Hoa Giáp.`);
  }
  return mod(6 * canIndex - 5 * chiIndex, 60);
}

/** Tra Nạp Âm (tên và Ngũ Hành) từ cặp Can-Chi bất kỳ. */
export function getNapAm(canIndex: number, chiIndex: number): {
  name: string;
  element: FiveElement;
} {
  const sexagenaryIdx = getSexagenaryIndex(canIndex, chiIndex);
  return NAP_AM_TABLE[Math.floor(sexagenaryIdx / 2)];
}

/**
 * An cung Mệnh & cung Thân.
 * - Khởi tháng 1 Âm tại Dần (2), đếm thuận đến tháng sinh.
 * - Từ đó khởi giờ Tý (0): đếm NGHỊCH đến giờ sinh -> Mệnh; đếm THUẬN -> Thân.
 */
export function calculateMenhAndThan(
  lunarMonth: number,
  hourChiIndex: number
): { menhChiIndex: number; thanChiIndex: number } {
  if (lunarMonth < 1 || lunarMonth > 12) {
    throw new RangeError(`Tháng âm lịch không hợp lệ: ${lunarMonth}`);
  }
  const monthPalace = mod(2 + (lunarMonth - 1), 12);
  const menhChiIndex = mod(monthPalace - hourChiIndex, 12);
  const thanChiIndex = mod(monthPalace + hourChiIndex, 12);
  return { menhChiIndex, thanChiIndex };
}

/**
 * Ngũ Dần Độn: tính Thiên Can của cung Dần (chiIndex = 2) từ Can năm sinh.
 * Giáp/Kỷ -> Bính(2); Ất/Canh -> Mậu(4); Bính/Tân -> Canh(6); Đinh/Nhâm -> Nhâm(8); Mậu/Quý -> Giáp(0).
 */
export function getDanCanIndex(yearCanIndex: number): number {
  return mod((yearCanIndex % 5) * 2 + 2, 10);
}

/** Tính Thiên Can của một cung bất kỳ dựa vào Địa Chi của cung đó. */
export function getPalaceCanIndex(yearCanIndex: number, palaceChiIndex: number): number {
  const danCan = getDanCanIndex(yearCanIndex);
  const offsetFromDan = mod(palaceChiIndex - 2, 12);
  return mod(danCan + offsetFromDan, 10);
}

/** Xác định Cục từ Can-Chi của cung Mệnh (Ngũ Hành Nạp Âm của cung Mệnh). */
export function calculateCuc(
  menhCanIndex: number,
  menhChiIndex: number
): { value: CucValue; element: FiveElement; name: string } {
  const napAm = getNapAm(menhCanIndex, menhChiIndex);
  const cucInfo = CUC_BY_ELEMENT[napAm.element];
  return {
    value: cucInfo.value,
    element: napAm.element,
    name: cucInfo.name,
  };
}
