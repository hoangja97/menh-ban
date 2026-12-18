import { getSexagenaryIndex, mod } from './core-calculator';
import { CachCucItem, CanLuongResult, FiveElement, PalaceData } from './types';

/** Tuần Không (2 cung Địa Chi trống ngoài tuần Giáp–Quý của năm sinh). */
export function getTuanChiIndices(
  yearCanIndex: number,
  yearChiIndex: number
): [number, number] {
  const first = mod(yearChiIndex - yearCanIndex - 2, 12);
  return [first, mod(first + 1, 12)];
}

/** Triệt Lộ Không Vong theo Thiên Can năm sinh. */
export function getTrietChiIndices(yearCanIndex: number): [number, number] {
  const first = mod(8 - (yearCanIndex % 5) * 2, 12);
  return [first, mod(first + 1, 12)];
}

/** Chủ Mệnh theo Địa Chi của cung Mệnh. */
export function getChuMenh(menhChiIndex: number): string {
  const map = [
    'Tham Lang', // Tý
    'Cự Môn',    // Sửu
    'Lộc Tồn',   // Dần
    'Văn Khúc',  // Mão
    'Liêm Trinh',// Thìn
    'Vũ Khúc',   // Tỵ
    'Phá Quân',  // Ngọ
    'Vũ Khúc',   // Mùi
    'Liêm Trinh',// Thân
    'Văn Khúc',  // Dậu
    'Lộc Tồn',   // Tuất
    'Cự Môn',    // Hợi
  ];
  return map[mod(menhChiIndex, 12)];
}

/** Chủ Thân theo Địa Chi năm sinh. */
export function getChuThan(yearChiIndex: number): string {
  const map = [
    'Linh Tinh',   // Tý
    'Thiên Tướng', // Sửu
    'Thiên Lương', // Dần
    'Thiên Đồng',  // Mão
    'Văn Xương',   // Thìn
    'Thiên Cơ',    // Tỵ
    'Hỏa Tinh',    // Ngọ
    'Thiên Tướng', // Mùi
    'Thiên Lương', // Thân
    'Thiên Đồng',  // Dậu
    'Văn Xương',   // Tuất
    'Thiên Cơ',    // Hợi
  ];
  return map[mod(yearChiIndex, 12)];
}

const ELEMENT_NAMES: Record<FiveElement, string> = {
  KIM: 'Kim',
  MOC: 'Mộc',
  THUY: 'Thủy',
  HOA: 'Hỏa',
  THO: 'Thổ',
};

const SINH_MAP: Record<FiveElement, FiveElement> = {
  KIM: 'THUY',
  THUY: 'MOC',
  MOC: 'HOA',
  HOA: 'THO',
  THO: 'KIM',
};

const KHAC_MAP: Record<FiveElement, FiveElement> = {
  KIM: 'MOC',
  MOC: 'THO',
  THO: 'THUY',
  THUY: 'HOA',
  HOA: 'KIM',
};

/** Quan hệ sinh khắc giữa Cục và Bản Mệnh Nạp Âm. */
export function getCucMenhRelation(
  cucEl: FiveElement,
  menhEl: FiveElement
): string {
  const cName = ELEMENT_NAMES[cucEl];
  const mName = ELEMENT_NAMES[menhEl];
  if (cucEl === menhEl) return `Cục ${cName} – Mệnh ${mName} (Bình hòa, thuận lợi)`;
  if (SINH_MAP[cucEl] === menhEl) return `Cục ${cName} sinh Mệnh ${mName} (Rất tốt, được hoàn cảnh nâng đỡ)`;
  if (SINH_MAP[menhEl] === cucEl) return `Mệnh ${mName} sinh Cục ${cName} (Chủ động cống hiến, hao tâm lực)`;
  if (KHAC_MAP[cucEl] === menhEl) return `Cục ${cName} khắc Mệnh ${mName} (Gặp nhiều thử thách từ môi trường)`;
  return `Mệnh ${mName} khắc Cục ${cName} (Bản lĩnh chế ngự hoàn cảnh)`;
}

/**
 * Cân Xương Tính Số (Viên Thiên Cang) theo Can Chi năm sinh, tháng Âm, ngày Âm, giờ Chi.
 * Giá trị tính bằng "chỉ" (10 chỉ = 1 lượng).
 */
const YEAR_WEIGHTS_CHI = [
  12, 9, 6, 7, 12, 5, 9, 8, 7, 8,
  15, 9, 16, 8, 8, 19, 12, 6, 8, 7,
  5, 15, 6, 16, 15, 7, 9, 12, 10, 7,
  15, 6, 5, 14, 14, 9, 7, 7, 9, 12,
  8, 7, 13, 5, 14, 5, 9, 17, 5, 7,
  12, 8, 8, 6, 19, 6, 8, 16, 10, 7,
] as const;

const MONTH_WEIGHTS_CHI = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5] as const;
const DAY_WEIGHTS_CHI = [
  5, 10, 8, 15, 16, 15, 8, 16, 8, 16,
  9, 17, 8, 17, 10, 8, 9, 8, 5, 15,
  10, 9, 8, 9, 15, 18, 7, 8, 16, 6,
] as const;
const HOUR_WEIGHTS_CHI = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6] as const;

export function calculateCanLuong(
  yearCanIndex: number,
  yearChiIndex: number,
  lunarMonth: number,
  lunarDay: number,
  hourChiIndex: number
): CanLuongResult {
  const sexagenaryIdx = getSexagenaryIndex(yearCanIndex, yearChiIndex);
  const totalChi =
    YEAR_WEIGHTS_CHI[sexagenaryIdx] +
    MONTH_WEIGHTS_CHI[mod(lunarMonth - 1, 12)] +
    DAY_WEIGHTS_CHI[mod(lunarDay - 1, 30)] +
    HOUR_WEIGHTS_CHI[mod(hourChiIndex, 12)];

  const luong = Math.floor(totalChi / 10);
  const chi = totalChi % 10;

  let rating = 'Trung bình khá';
  let description =
    'Số mệnh ở mức cân bằng, có lúc thuận có lúc thử thách; thành tựu tỷ lệ thuận với sự bền bỉ và tu dưỡng.';
  if (totalChi >= 50) {
    rating = 'Phú quý cát tường';
    description =
      'Cân lượng cao, nền tảng phúc lộc dồi dào, dễ gặp quý nhân nâng đỡ và đạt vị thế vững vàng.';
  } else if (totalChi >= 40) {
    rating = 'Khá tốt, hậu vận vững';
    description =
      'Tự lập thành công, trung vận trở đi công danh và tài lộc dần ổn định, có của để dành.';
  } else if (totalChi < 30) {
    rating = 'Tự lập vươn lên';
    description =
      'Tiền vận nhiều trải nghiệm, cần tự lực cánh sinh nhưng càng rèn giũa càng vững vàng về sau.';
  }

  return { luong, chi, totalChi, rating, description };
}

/** Nhận diện các Cách Cục kinh điển quanh Tam Phương Tứ Chính cung Mệnh. */
export function detectCachCuc(
  palaces: PalaceData[],
  menhChiIndex: number
): CachCucItem[] {
  const results: CachCucItem[] = [];
  const tptcIndices = [
    menhChiIndex,
    mod(menhChiIndex + 4, 12),
    mod(menhChiIndex + 8, 12),
    mod(menhChiIndex + 6, 12),
  ];
  const tptcPalaces = palaces.filter((p) => tptcIndices.includes(p.chiIndex));
  const tptcStarCodes = new Set(
    tptcPalaces.flatMap((p) => p.stars.map((s) => s.code))
  );
  const menhPalace = palaces.find((p) => p.chiIndex === menhChiIndex);
  const menhMajorCodes = new Set(
    menhPalace?.stars.filter((s) => s.category === 'CHINH_TINH').map((s) => s.code) ?? []
  );

  if (menhMajorCodes.size === 0) {
    results.push({
      code: 'VO_CHINH_DIEU',
      name: 'Mệnh Vô Chính Diệu',
      rating: 'BINH_HOA',
      description:
        'Cung Mệnh không có Chính tinh tọa thủ, tính cách linh hoạt, dễ thích nghi môi trường và mượn lực từ cung Thiên Di xung chiếu.',
    });
  }

  if (
    tptcStarCodes.has('TU_VI') &&
    tptcStarCodes.has('THIEN_PHU') &&
    tptcStarCodes.has('VU_KHUC') &&
    tptcStarCodes.has('THIEN_TUONG')
  ) {
    results.push({
      code: 'TU_PHU_VU_TUONG',
      name: 'Tử Phủ Vũ Tướng',
      rating: 'TOT',
      description:
        'Bộ tứ sao quyền quý hội tụ trong Tam phương tứ chính, chủ về bản lĩnh lãnh đạo, ổn định và uy tín xã hội.',
    });
  }

  if (
    tptcStarCodes.has('THAT_SAT') &&
    tptcStarCodes.has('PHA_QUAN') &&
    tptcStarCodes.has('THAM_LANG')
  ) {
    results.push({
      code: 'SAT_PHA_THAM',
      name: 'Sát Phá Tham',
      rating: 'BINH_HOA',
      description:
        'Cách cục năng động, ưa đột phá và thay đổi; hợp môi trường cạnh tranh, khởi nghiệp hoặc cải cách.',
    });
  }

  if (
    tptcStarCodes.has('THIEN_CO') &&
    tptcStarCodes.has('THAI_AM') &&
    tptcStarCodes.has('THIEN_DONG') &&
    tptcStarCodes.has('THIEN_LUONG')
  ) {
    results.push({
      code: 'CO_NGUYET_DONG_LUONG',
      name: 'Cơ Nguyệt Đồng Lương',
      rating: 'TOT',
      description:
        'Cách cục ôn hòa, thiên về trí tuệ, chuyên môn, tham mưu, giáo dục hoặc quản lý hành chính bền vững.',
    });
  }

  if (tptcStarCodes.has('CU_MON') && tptcStarCodes.has('THAI_DUONG')) {
    results.push({
      code: 'CU_NHAT',
      name: 'Cự Nhật',
      rating: 'TOT',
      description:
        'Hội tụ năng lực ngôn ngữ, truyền đạt và ánh sáng minh bạch; thuận lợi về ngoại giao, luật, truyền thông hoặc giảng dạy.',
    });
  }

  if (
    tptcStarCodes.has('LOC_TON') &&
    tptcPalaces.some((p) => p.stars.some((s) => s.tuHoa === 'HOA_LOC'))
  ) {
    results.push({
      code: 'SONG_LOC_TRIEU_VIEN',
      name: 'Song Lộc Triều Viên',
      rating: 'TOT',
      description:
        'Lộc Tồn và Hóa Lộc cùng hội chiếu về Mệnh, gia tăng cơ hội tài chính và nguồn lực hỗ trợ.',
    });
  }

  return results;
}
