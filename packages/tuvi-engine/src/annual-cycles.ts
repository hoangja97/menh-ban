import { DIA_CHI, THIEN_CAN, TU_HOA_TABLES } from './constants';
import { getYearCanIndex, getYearChiIndex, mod } from './core-calculator';
import { AnnualCycleInfo, GenderRule, PalaceData, TuHoaSchool, TuHoaType } from './types';

const STAR_CODE_TO_NAME: Record<string, string> = {
  TU_VI: 'Tử Vi',
  THIEN_CO: 'Thiên Cơ',
  THAI_DUONG: 'Thái Dương',
  VU_KHUC: 'Vũ Khúc',
  THIEN_DONG: 'Thiên Đồng',
  LIEM_TRINH: 'Liêm Trinh',
  THIEN_PHU: 'Thiên Phủ',
  THAI_AM: 'Thái Âm',
  THAM_LANG: 'Tham Lang',
  CU_MON: 'Cự Môn',
  THIEN_TUONG: 'Thiên Tướng',
  THIEN_LUONG: 'Thiên Lương',
  THAT_SAT: 'Thất Sát',
  PHA_QUAN: 'Phá Quân',
  TA_PHU: 'Tả Phụ',
  HUU_BAT: 'Hữu Bật',
  VAN_XUONG: 'Văn Xương',
  VAN_KHUC: 'Văn Khúc',
};

/**
 * Cung khởi Tiểu Vận tại tuổi mụ = 1 theo Tam Hợp Chi năm sinh:
 * - Dần Ngọ Tuất -> Thìn (4)
 * - Thân Tý Thìn -> Tuất (10)
 * - Tỵ Dậu Sửu -> Mùi (7)
 * - Hợi Mão Mùi -> Sửu (1)
 */
export function getTieuVanStartChi(birthYearChiIndex: number): number {
  const mod4 = birthYearChiIndex % 4;
  if (mod4 === 2) return 4;  // Dần Ngọ Tuất -> Thìn
  if (mod4 === 0) return 10; // Thân Tý Thìn -> Tuất
  if (mod4 === 1) return 7;  // Tỵ Dậu Sửu -> Mùi
  return 1;                  // Hợi Mão Mùi -> Sửu
}

/**
 * Tính Tiểu Vận, Lưu Thái Tuế, Đại Vận, Lưu Tứ Hóa và 12 Nguyệt Hạn cho năm targetYear.
 */
export function calculateAnnualCycle(params: {
  lunarBirthYear: number;
  birthYearChiIndex: number;
  lunarBirthMonth: number;
  hourChiIndex: number;
  gender: GenderRule;
  targetYear: number;
  palaces: PalaceData[];
  tuHoaSchool?: TuHoaSchool;
}): AnnualCycleInfo {
  const {
    lunarBirthYear,
    birthYearChiIndex,
    lunarBirthMonth,
    hourChiIndex,
    gender,
    targetYear,
    palaces,
    tuHoaSchool = 'NAM_PHAI',
  } = params;

  const nominalAge = targetYear - lunarBirthYear + 1;
  const targetYearCanIndex = getYearCanIndex(targetYear);
  const targetYearChiIndex = getYearChiIndex(targetYear);

  // Tiểu Vận: tuổi 1 tại cung khởi; Nam đi thuận (+1), Nữ đi nghịch (-1)
  const startChi = getTieuVanStartChi(birthYearChiIndex);
  const direction = gender === 'MALE' ? 1 : -1;
  const tieuVanChiIndex = mod(startChi + direction * (nominalAge - 1), 12);
  const tieuVanPalace = palaces.find((p) => p.chiIndex === tieuVanChiIndex);

  // Đại Vận ứng với tuổi mụ hiện tại
  const daiVanPalace = palaces.find(
    (p) => nominalAge >= p.majorCycleStartAge && nominalAge <= p.majorCycleEndAge
  );

  // Lưu Thái Tuế tại cung có Địa Chi trùng năm xem hạn
  const luuThaiTueChiIndex = targetYearChiIndex;

  // An các sao Lưu niên (L.Thái Tuế, L.Tang Môn, L.Bạch Hổ, L.Thiên Khốc, L.Thiên Hư, L.Lộc Tồn, L.Kình Dương, L.Đà La, L.Thiên Mã)
  const luuNienStarsByChi: Record<number, string[]> = {};
  for (let i = 0; i < 12; i++) luuNienStarsByChi[i] = [];
  const addLuu = (chiIdx: number, label: string) => {
    luuNienStarsByChi[mod(chiIdx, 12)].push(label);
  };
  addLuu(targetYearChiIndex, 'L.Thái Tuế');
  addLuu(targetYearChiIndex + 2, 'L.Tang Môn');
  addLuu(targetYearChiIndex + 8, 'L.Bạch Hổ');
  addLuu(6 - targetYearChiIndex, 'L.Thiên Khốc');
  addLuu(6 + targetYearChiIndex, 'L.Thiên Hư');
  const locTonByCan = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  const luuLocTon = locTonByCan[targetYearCanIndex];
  addLuu(luuLocTon, 'L.Lộc Tồn');
  addLuu(luuLocTon + 1, 'L.Kình Dương');
  addLuu(luuLocTon - 1, 'L.Đà La');
  const mod4 = targetYearChiIndex % 4;
  const luuThienMa = mod4 === 2 ? 8 : mod4 === 0 ? 2 : mod4 === 1 ? 11 : 5;
  addLuu(luuThienMa, 'L.Thiên Mã');

  // Lưu Tứ Hóa theo Thiên Can của năm xem hạn
  const row = TU_HOA_TABLES[tuHoaSchool][targetYearCanIndex];
  const luuTuHoa: Array<{ type: TuHoaType; starCode: string; starName: string }> = (
    ['HOA_LOC', 'HOA_QUYEN', 'HOA_KHOA', 'HOA_KY'] as const
  ).map((type) => {
    const starCode = row[type];
    return {
      type,
      starCode,
      starName: STAR_CODE_TO_NAME[starCode] ?? starCode,
    };
  });

  // Nguyệt Hạn (12 tháng Lưu niên): từ cung Tiểu Vận (hoặc Lưu Thái Tuế) đếm nghịch đến tháng sinh,
  // rồi đếm thuận đến giờ sinh -> cung Tháng 1, sau đó đi thuận 12 tháng.
  const month1Chi = mod(tieuVanChiIndex - (lunarBirthMonth - 1) + hourChiIndex, 12);
  const monthlyChiIndices = Array.from({ length: 12 }, (_, idx) => mod(month1Chi + idx, 12));

  return {
    targetYear,
    targetYearCanIndex,
    targetYearCanName: THIEN_CAN[targetYearCanIndex],
    targetYearChiIndex,
    targetYearChiName: DIA_CHI[targetYearChiIndex],
    nominalAge,
    daiVanChiIndex: daiVanPalace?.chiIndex ?? null,
    daiVanPalaceName: daiVanPalace?.palaceName ?? null,
    tieuVanChiIndex,
    tieuVanPalaceName: tieuVanPalace?.palaceName ?? DIA_CHI[tieuVanChiIndex],
    luuThaiTueChiIndex,
    luuTuHoa,
    luuNienStarsByChi,
    monthlyChiIndices,
  };
}
