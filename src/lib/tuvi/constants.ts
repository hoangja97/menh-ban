import { Element, PalaceKey, Polarity } from "./types";

export const THIEN_CAN = [
  "Giáp",
  "Ất",
  "Bính",
  "Đinh",
  "Mậu",
  "Kỷ",
  "Canh",
  "Tân",
  "Nhâm",
  "Quý",
] as const;

export const DIA_CHI = [
  "Tý",
  "Sửu",
  "Dần",
  "Mão",
  "Thìn",
  "Tỵ",
  "Ngọ",
  "Mùi",
  "Thân",
  "Dậu",
  "Tuất",
  "Hợi",
] as const;

export const HOUR_CHI_RANGES: { chiIndex: number; chiName: string; label: string }[] = [
  { chiIndex: 0, chiName: "Tý", label: "23:00 – 00:59" },
  { chiIndex: 1, chiName: "Sửu", label: "01:00 – 02:59" },
  { chiIndex: 2, chiName: "Dần", label: "03:00 – 04:59" },
  { chiIndex: 3, chiName: "Mão", label: "05:00 – 06:59" },
  { chiIndex: 4, chiName: "Thìn", label: "07:00 – 08:59" },
  { chiIndex: 5, chiName: "Tỵ", label: "09:00 – 10:59" },
  { chiIndex: 6, chiName: "Ngọ", label: "11:00 – 12:59" },
  { chiIndex: 7, chiName: "Mùi", label: "13:00 – 14:59" },
  { chiIndex: 8, chiName: "Thân", label: "15:00 – 16:59" },
  { chiIndex: 9, chiName: "Dậu", label: "17:00 – 18:59" },
  { chiIndex: 10, chiName: "Tuất", label: "19:00 – 20:59" },
  { chiIndex: 11, chiName: "Hợi", label: "21:00 – 22:59" },
];

export const PALACE_ORDER: { key: PalaceKey; name: string }[] = [
  { key: "menh", name: "Mệnh" },
  { key: "phu_mau", name: "Phụ Mẫu" },
  { key: "phuc_duc", name: "Phúc Đức" },
  { key: "dien_trach", name: "Điền Trạch" },
  { key: "quan_loc", name: "Quan Lộc" },
  { key: "no_boc", name: "Nô Bộc" },
  { key: "thien_di", name: "Thiên Di" },
  { key: "tat_ach", name: "Tật Ách" },
  { key: "tai_bach", name: "Tài Bạch" },
  { key: "tu_tuc", name: "Tử Tức" },
  { key: "phu_the", name: "Phu Thê" },
  { key: "huynh_de", name: "Huynh Đệ" },
];

export const ELEMENT_LABELS: Record<Element, string> = {
  kim: "Kim",
  moc: "Mộc",
  thuy: "Thủy",
  hoa: "Hỏa",
  tho: "Thổ",
};

export const BRIGHTNESS_LABELS: Record<string, { short: string; full: string }> = {
  mieu: { short: "M", full: "Miếu địa" },
  vuong: { short: "V", full: "Vượng địa" },
  dac: { short: "Đ", full: "Đắc địa" },
  binh: { short: "B", full: "Bình hòa" },
  ham: { short: "H", full: "Hãm địa" },
  khong_xet: { short: "", full: "Không xét miếu hãm" },
};

/**
 * 30 cặp Lục Thập Hoa Giáp Nạp Âm (60 năm).
 * Index = Math.floor(sexagenaryIndex / 2), với sexagenaryIndex ∈ [0..59]
 * Giáp Tý = 0, Ất Sửu = 1 -> index 0 (Hải Trung Kim)
 */
export const NAP_AM_PAIRS: { name: string; element: Element }[] = [
  { name: "Hải Trung Kim", element: "kim" },     // 0: Giáp Tý, Ất Sửu
  { name: "Lư Trung Hỏa", element: "hoa" },      // 1: Bính Dần, Đinh Mão
  { name: "Đại Lâm Mộc", element: "moc" },       // 2: Mậu Thìn, Kỷ Tỵ
  { name: "Lộ Bàng Thổ", element: "tho" },       // 3: Canh Ngọ, Tân Mùi
  { name: "Kiếm Phong Kim", element: "kim" },    // 4: Nhâm Thân, Quý Dậu
  { name: "Sơn Đầu Hỏa", element: "hoa" },       // 5: Giáp Tuất, Ất Hợi
  { name: "Giản Hạ Thủy", element: "thuy" },     // 6: Bính Tý, Đinh Sửu
  { name: "Thành Đầu Thổ", element: "tho" },     // 7: Mậu Dần, Kỷ Mão
  { name: "Bạch Lạp Kim", element: "kim" },      // 8: Canh Thìn, Tân Tỵ
  { name: "Dương Liễu Mộc", element: "moc" },    // 9: Nhâm Ngọ, Quý Mùi
  { name: "Tuyền Trung Thủy", element: "thuy" }, // 10: Giáp Thân, Ất Dậu
  { name: "Ốc Thượng Thổ", element: "tho" },     // 11: Bính Tuất, Đinh Hợi
  { name: "Tích Lịch Hỏa", element: "hoa" },     // 12: Mậu Tý, Kỷ Sửu
  { name: "Tùng Bách Mộc", element: "moc" },     // 13: Canh Dần, Tân Mão
  { name: "Trường Lưu Thủy", element: "thuy" },  // 14: Nhâm Thìn, Quý Tỵ
  { name: "Sa Trung Kim", element: "kim" },      // 15: Giáp Ngọ, Ất Mùi
  { name: "Sơn Hạ Hỏa", element: "hoa" },        // 16: Bính Thân, Đinh Dậu
  { name: "Bình Địa Mộc", element: "moc" },      // 17: Mậu Tuất, Kỷ Hợi
  { name: "Bích Thượng Thổ", element: "tho" },   // 18: Canh Tý, Tân Sửu
  { name: "Kim Bạch Kim", element: "kim" },      // 19: Nhâm Dần, Quý Mão
  { name: "Phú Đăng Hỏa", element: "hoa" },      // 20: Giáp Thìn, Ất Tỵ
  { name: "Thiên Hà Thủy", element: "thuy" },    // 21: Bính Ngọ, Đinh Mùi
  { name: "Đại Trạch Thổ", element: "tho" },     // 22: Mậu Thân, Kỷ Dậu
  { name: "Thoa Xuyến Kim", element: "kim" },    // 23: Canh Tuất, Tân Hợi
  { name: "Tang Đố Mộc", element: "moc" },       // 24: Nhâm Tý, Quý Sửu
  { name: "Đại Khê Thủy", element: "thuy" },     // 25: Giáp Dần, Ất Mão
  { name: "Sa Trung Thổ", element: "tho" },      // 26: Bính Thìn, Đinh Tỵ
  { name: "Thiên Thượng Hỏa", element: "hoa" },  // 27: Mậu Ngọ, Kỷ Mùi
  { name: "Thạch Lựu Mộc", element: "moc" },     // 28: Canh Thân, Tân Dậu
  { name: "Đại Hải Thủy", element: "thuy" },     // 29: Nhâm Tuất, Quý Hợi
];

export const CUC_BY_ELEMENT: Record<Element, { number: 2 | 3 | 4 | 5 | 6; name: string }> = {
  thuy: { number: 2, name: "Thủy Nhị Cục" },
  moc: { number: 3, name: "Mộc Tam Cục" },
  kim: { number: 4, name: "Kim Tứ Cục" },
  tho: { number: 5, name: "Thổ Ngũ Cục" },
  hoa: { number: 6, name: "Hỏa Lục Cục" },
};

/** Mệnh chủ theo Địa Chi cung Mệnh (Tý..Hợi) — Nam Phái chuẩn */
export const MENH_CHU_BY_CHI: readonly string[] = [
  "Tham Lang", // Tý
  "Cự Môn",    // Sửu
  "Lộc Tồn",   // Dần
  "Văn Khúc",  // Mão
  "Liêm Trinh",// Thìn
  "Vũ Khúc",   // Tỵ
  "Phá Quân",  // Ngọ
  "Vũ Khúc",   // Mùi
  "Liêm Trinh",// Thân
  "Văn Khúc",  // Dậu
  "Lộc Tồn",   // Tuất
  "Cự Môn",    // Hợi
];

/** Thân chủ theo Địa Chi năm sinh (Tý..Hợi) — Nam Phái chuẩn */
export const THAN_CHU_BY_YEAR_CHI: readonly string[] = [
  "Linh Tinh",  // Tý
  "Thiên Tướng",// Sửu
  "Thiên Lương",// Dần
  "Thiên Đồng", // Mão
  "Văn Xương",  // Thìn
  "Thiên Cơ",   // Tỵ
  "Hỏa Tinh",   // Ngọ
  "Thiên Tướng",// Mùi
  "Thiên Lương",// Thân
  "Thiên Đồng", // Dậu
  "Văn Xương",  // Tuất
  "Thiên Cơ",   // Hợi
];

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function getCanPolarity(canIndex: number): Polarity {
  return mod(canIndex, 2) === 0 ? "duong" : "am";
}

export function getChiPolarity(chiIndex: number): Polarity {
  return mod(chiIndex, 2) === 0 ? "duong" : "am";
}

/**
 * Tìm chỉ số Lục Thập Hoa Giáp (0..59) từ (canIndex, chiIndex).
 * Chỉ hợp lệ khi canIndex % 2 === chiIndex % 2.
 */
export function getSexagenaryIndex(canIndex: number, chiIndex: number): number {
  const c = mod(canIndex, 10);
  const z = mod(chiIndex, 12);
  for (let i = 0; i < 60; i++) {
    if (i % 10 === c && i % 12 === z) {
      return i;
    }
  }
  throw new Error(`Invalid Can-Chi pair: (${canIndex}, ${chiIndex})`);
}

export function getNapAm(canIndex: number, chiIndex: number): { name: string; element: Element } {
  const idx = getSexagenaryIndex(canIndex, chiIndex);
  return NAP_AM_PAIRS[Math.floor(idx / 2)];
}

export function getElementRelation(menh: Element, cuc: Element): string {
  if (menh === cuc) {
    return "Mệnh Cục bình hòa (cùng hành — nền tảng ổn định)";
  }
  const sinhMap: Record<Element, Element> = {
    kim: "thuy",
    thuy: "moc",
    moc: "hoa",
    hoa: "tho",
    tho: "kim",
  };
  const khacMap: Record<Element, Element> = {
    kim: "moc",
    moc: "tho",
    tho: "thuy",
    thuy: "hoa",
    hoa: "kim",
  };

  if (sinhMap[cuc] === menh) {
    return "Cục sinh Mệnh (hoàn cảnh có xu hướng nâng đỡ bản mệnh)";
  }
  if (sinhMap[menh] === cuc) {
    return "Mệnh sinh Cục (bản mệnh thường chủ động cống hiến, dễ hao tâm lực)";
  }
  if (khacMap[menh] === cuc) {
    return "Mệnh khắc Cục (có xu hướng chủ động vượt khó, tự tạo lối đi)";
  }
  return "Cục khắc Mệnh (môi trường đặt ra nhiều thử thách đòi hỏi bản lĩnh thích nghi)";
}

/**
 * Tọa độ lưới 4x4 truyền thống của 12 cung Địa Chi (row 0..3, col 0..3).
 * Hàng 0: Tỵ(5), Ngọ(6), Mùi(7), Thân(8)
 * Hàng 1: Thìn(4), [center], [center], Dậu(9)
 * Hàng 2: Mão(3), [center], [center], Tuất(10)
 * Hàng 3: Dần(2), Sửu(1), Tý(0), Hợi(11)
 */
export const PALACE_GRID_POSITIONS: { chiIndex: number; row: number; col: number }[] = [
  { chiIndex: 5, row: 0, col: 0 },  // Tỵ
  { chiIndex: 6, row: 0, col: 1 },  // Ngọ
  { chiIndex: 7, row: 0, col: 2 },  // Mùi
  { chiIndex: 8, row: 0, col: 3 },  // Thân
  { chiIndex: 4, row: 1, col: 0 },  // Thìn
  { chiIndex: 9, row: 1, col: 3 },  // Dậu
  { chiIndex: 3, row: 2, col: 0 },  // Mão
  { chiIndex: 10, row: 2, col: 3 }, // Tuất
  { chiIndex: 2, row: 3, col: 0 },  // Dần
  { chiIndex: 1, row: 3, col: 1 },  // Sửu
  { chiIndex: 0, row: 3, col: 2 },  // Tý
  { chiIndex: 11, row: 3, col: 3 }, // Hợi
];
