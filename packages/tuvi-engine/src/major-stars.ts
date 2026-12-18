import { MAJOR_STAR_BRIGHTNESS } from './constants';
import { mod } from './core-calculator';
import { CucValue, StarPlacement } from './types';

/**
 * Thuật toán an sao Tử Vi theo Ngày sinh Âm lịch (1..30) và Cục (2,3,4,5,6).
 * Cơ sở: Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang).
 */
export function calculateTuViPosition(lunarDay: number, cuc: CucValue): number {
  if (lunarDay < 1 || lunarDay > 30) {
    throw new RangeError(`Ngày âm lịch không hợp lệ: ${lunarDay}`);
  }
  const remainder = lunarDay % cuc;
  const k = remainder === 0 ? 0 : cuc - remainder; // Số mượn nhỏ nhất >= 0
  const quotient = (lunarDay + k) / cuc;

  const basePos = mod(2 + quotient - 1, 12); // Khởi Dần (2), tiến (quotient - 1)
  if (k === 0) return basePos;

  // Số mượn chẵn tiến thuận k bước; số mượn lẻ lùi nghịch k bước
  return k % 2 === 0 ? mod(basePos + k, 12) : mod(basePos - k, 12);
}

/** An Thiên Phủ đối xứng Tử Vi qua trục Dần (2) – Thân (8). */
export function calculateThienPhuPosition(tuViChiIndex: number): number {
  return mod(4 - tuViChiIndex, 12);
}

/** An toàn bộ 14 Chính Tinh vào 12 cung Địa Chi (Map chiIndex -> StarPlacement[]). */
export function placeFourteenMajorStars(
  lunarDay: number,
  cuc: CucValue
): Map<number, StarPlacement[]> {
  const map = new Map<number, StarPlacement[]>();
  for (let i = 0; i < 12; i++) map.set(i, []);

  const addStar = (chiIdx: number, star: StarPlacement) => {
    const normalized = mod(chiIdx, 12);
    const brightness = MAJOR_STAR_BRIGHTNESS[star.code]?.[normalized];
    map.get(normalized)!.push(brightness ? { ...star, brightness } : star);
  };

  const tuVi = calculateTuViPosition(lunarDay, cuc);
  const thienPhu = calculateThienPhuPosition(tuVi);

  // Vòng Tử Vi (6 sao, đi NGHỊCH)
  const tuViRing: Array<{ offset: number; star: StarPlacement }> = [
    { offset: 0, star: { code: 'TU_VI', name: 'Tử Vi', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'THO' } },
    { offset: -1, star: { code: 'THIEN_CO', name: 'Thiên Cơ', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'MOC' } },
    { offset: -3, star: { code: 'THAI_DUONG', name: 'Thái Dương', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'HOA' } },
    { offset: -4, star: { code: 'VU_KHUC', name: 'Vũ Khúc', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'KIM' } },
    { offset: -5, star: { code: 'THIEN_DONG', name: 'Thiên Đồng', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'THUY' } },
    { offset: -8, star: { code: 'LIEM_TRINH', name: 'Liêm Trinh', category: 'CHINH_TINH', group: 'TU_VI_RING', element: 'HOA' } },
  ];

  // Vòng Thiên Phủ (8 sao, đi THUẬN)
  const thienPhuRing: Array<{ offset: number; star: StarPlacement }> = [
    { offset: 0, star: { code: 'THIEN_PHU', name: 'Thiên Phủ', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THO' } },
    { offset: 1, star: { code: 'THAI_AM', name: 'Thái Âm', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THUY' } },
    { offset: 2, star: { code: 'THAM_LANG', name: 'Tham Lang', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THUY' } },
    { offset: 3, star: { code: 'CU_MON', name: 'Cự Môn', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THUY' } },
    { offset: 4, star: { code: 'THIEN_TUONG', name: 'Thiên Tướng', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THUY' } },
    { offset: 5, star: { code: 'THIEN_LUONG', name: 'Thiên Lương', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'MOC' } },
    { offset: 6, star: { code: 'THAT_SAT', name: 'Thất Sát', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'KIM' } },
    { offset: 10, star: { code: 'PHA_QUAN', name: 'Phá Quân', category: 'CHINH_TINH', group: 'THIEN_PHU_RING', element: 'THUY' } },
  ];

  for (const item of tuViRing) addStar(tuVi + item.offset, item.star);
  for (const item of thienPhuRing) addStar(thienPhu + item.offset, item.star);

  return map;
}
