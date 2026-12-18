import { mod } from "./constants";
import { Element, StarGroup, StarPlacement, TuHoaType } from "./types";

/** Bảng Lộc Tồn theo Thiên Can năm sinh (0=Giáp..9=Quý) */
export const LOC_TON_BY_CAN: readonly number[] = [
  2,  // Giáp -> Dần
  3,  // Ất -> Mão
  5,  // Bính -> Tỵ
  6,  // Đinh -> Ngọ
  5,  // Mậu -> Tỵ
  6,  // Kỷ -> Ngọ
  8,  // Canh -> Thân
  9,  // Tân -> Dậu
  11, // Nhâm -> Hợi
  0,  // Quý -> Tý
];

/** Bảng Thiên Khôi / Thiên Việt theo Thiên Can năm sinh (Nam Phái chuẩn) */
export const KHOI_VIET_BY_CAN: readonly [number, number][] = [
  [1, 7],   // Giáp: Sửu, Mùi
  [0, 8],   // Ất: Tý, Thân
  [11, 9],  // Bính: Hợi, Dậu
  [11, 9],  // Đinh: Hợi, Dậu
  [1, 7],   // Mậu: Sửu, Mùi
  [0, 8],   // Kỷ: Tý, Thân
  [1, 7],   // Canh: Sửu, Mùi
  [6, 2],   // Tân: Ngọ, Dần
  [3, 5],   // Nhâm: Mão, Tỵ
  [3, 5],   // Quý: Mão, Tỵ
];

/** Bảng Thiên Quan / Thiên Phúc theo Thiên Can năm sinh (Nam Phái) */
const THIEN_QUAN_BY_CAN: readonly number[] = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
const THIEN_PHUC_BY_CAN: readonly number[] = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];

/**
 * Bảng Tứ Hóa theo Thiên Can năm sinh (Nam Phái — Vân Đằng Thái Thứ Lang).
 * Mỗi phần tử: { loc, quyen, khoa, ky } là star ID.
 */
export const TU_HOA_BY_CAN: readonly {
  loc: string;
  quyen: string;
  khoa: string;
  ky: string;
}[] = [
  // 0: Giáp — Liêm Phá Vũ Dương
  { loc: "liem_trinh", quyen: "pha_quan", khoa: "vu_khuc", ky: "thai_duong" },
  // 1: Ất — Cơ Lương Tử Âm
  { loc: "thien_co", quyen: "thien_luong", khoa: "tu_vi", ky: "thai_am" },
  // 2: Bính — Đồng Cơ Xương Liêm
  { loc: "thien_dong", quyen: "thien_co", khoa: "van_xuong", ky: "liem_trinh" },
  // 3: Đinh — Âm Đồng Cơ Cự
  { loc: "thai_am", quyen: "thien_dong", khoa: "thien_co", ky: "cu_mon" },
  // 4: Mậu — Tham Âm Bật Cơ
  { loc: "tham_lang", quyen: "thai_am", khoa: "huu_bat", ky: "thien_co" },
  // 5: Kỷ — Vũ Tham Lương Khúc
  { loc: "vu_khuc", quyen: "tham_lang", khoa: "thien_luong", ky: "van_khuc" },
  // 6: Canh — Dương Vũ Âm Đồng
  { loc: "thai_duong", quyen: "vu_khuc", khoa: "thai_am", ky: "thien_dong" },
  // 7: Tân — Cự Dương Khúc Xương
  { loc: "cu_mon", quyen: "thai_duong", khoa: "van_khuc", ky: "van_xuong" },
  // 8: Nhâm — Lương Tử Phù Vũ
  { loc: "thien_luong", quyen: "tu_vi", khoa: "ta_phu", ky: "vu_khuc" },
  // 9: Quý — Phá Cự Âm Tham
  { loc: "pha_quan", quyen: "cu_mon", khoa: "thai_am", ky: "tham_lang" },
];

export const STAR_ID_TO_NAME: Record<string, string> = {
  tu_vi: "Tử Vi",
  thien_co: "Thiên Cơ",
  thai_duong: "Thái Dương",
  vu_khuc: "Vũ Khúc",
  thien_dong: "Thiên Đồng",
  liem_trinh: "Liêm Trinh",
  thien_phu: "Thiên Phủ",
  thai_am: "Thái Âm",
  tham_lang: "Tham Lang",
  cu_mon: "Cự Môn",
  thien_tuong: "Thiên Tướng",
  thien_luong: "Thiên Lương",
  that_sat: "Thất Sát",
  pha_quan: "Phá Quân",
  ta_phu: "Tả Phù",
  huu_bat: "Hữu Bật",
  van_xuong: "Văn Xương",
  van_khuc: "Văn Khúc",
};

const VONG_THAI_TUE: { id: string; name: string; element: Element; nature: "cat" | "hung" | "trung_tinh" }[] = [
  { id: "thai_tue", name: "Thái Tuế", element: "hoa", nature: "trung_tinh" },
  { id: "thieu_duong", name: "Thiếu Dương", element: "hoa", nature: "cat" },
  { id: "tang_mon", name: "Tang Môn", element: "moc", nature: "hung" },
  { id: "thieu_am", name: "Thiếu Âm", element: "thuy", nature: "cat" },
  { id: "quan_phu_tue", name: "Quan Phù", element: "hoa", nature: "hung" },
  { id: "tu_phu", name: "Tử Phù", element: "hoa", nature: "hung" },
  { id: "tue_pha", name: "Tuế Phá", element: "hoa", nature: "hung" },
  { id: "long_duc", name: "Long Đức", element: "thuy", nature: "cat" },
  { id: "bach_ho", name: "Bạch Hổ", element: "kim", nature: "hung" },
  { id: "phuc_duc_sao", name: "Phúc Đức", element: "tho", nature: "cat" },
  { id: "dieu_khach", name: "Điếu Khách", element: "hoa", nature: "hung" },
  { id: "truc_phu", name: "Trực Phù", element: "kim", nature: "hung" },
];

const VONG_BAC_SI: { id: string; name: string; element: Element; nature: "cat" | "hung" | "trung_tinh" }[] = [
  { id: "bac_si", name: "Bác Sĩ", element: "thuy", nature: "cat" },
  { id: "luc_si", name: "Lực Sĩ", element: "hoa", nature: "cat" },
  { id: "thanh_long", name: "Thanh Long", element: "thuy", nature: "cat" },
  { id: "tieu_hao", name: "Tiểu Hao", element: "hoa", nature: "hung" },
  { id: "tuong_quan", name: "Tướng Quân", element: "moc", nature: "trung_tinh" },
  { id: "tau_thu", name: "Tấu Thư", element: "kim", nature: "cat" },
  { id: "phi_liem", name: "Phi Liêm", element: "hoa", nature: "hung" },
  { id: "hy_than", name: "Hỷ Thần", element: "hoa", nature: "cat" },
  { id: "benh_phu", name: "Bệnh Phù", element: "tho", nature: "hung" },
  { id: "dai_hao", name: "Đại Hao", element: "hoa", nature: "hung" },
  { id: "phuc_binh", name: "Phục Binh", element: "hoa", nature: "hung" },
  { id: "quan_phu_bs", name: "Quan Phủ", element: "hoa", nature: "hung" },
];

const VONG_TRANG_SINH: { id: string; name: string; nature: "cat" | "hung" | "trung_tinh" }[] = [
  { id: "trang_sinh", name: "Tràng Sinh", nature: "cat" },
  { id: "moc_duc", name: "Mộc Dục", nature: "trung_tinh" },
  { id: "quan_doi", name: "Quan Đới", nature: "cat" },
  { id: "lam_quan", name: "Lâm Quan", nature: "cat" },
  { id: "de_vuong", name: "Đế Vượng", nature: "cat" },
  { id: "suy", name: "Suy", nature: "trung_tinh" },
  { id: "benh", name: "Bệnh", nature: "hung" },
  { id: "tu", name: "Tử", nature: "hung" },
  { id: "mo", name: "Mộ", nature: "trung_tinh" },
  { id: "tuyet", name: "Tuyệt", nature: "hung" },
  { id: "thai", name: "Thai", nature: "trung_tinh" },
  { id: "duong", name: "Dưỡng", nature: "cat" },
];

function getTrangSinhStartChi(cucNumber: 2 | 3 | 4 | 5 | 6): number {
  switch (cucNumber) {
    case 2: // Thủy Nhị Cục
    case 5: // Thổ Ngũ Cục
      return 8; // Thân
    case 3: // Mộc Tam Cục
      return 11; // Hợi
    case 4: // Kim Tứ Cục
      return 5; // Tỵ
    case 6: // Hỏa Lục Cục
      return 2; // Dần
  }
}

export function getThienMaChi(yearChiIndex: number): number {
  const group = mod(yearChiIndex, 4);
  // 0: Tý(Thân-Tý-Thìn)->Dần(2); 1: Sửu(Tỵ-Dậu-Sửu)->Hợi(11);
  // 2: Dần(Dần-Ngọ-Tuất)->Thân(8); 3: Mão(Hợi-Mão-Mùi)->Tỵ(5)
  const map = [2, 11, 8, 5];
  return map[group];
}

function getDaoHoaChi(yearChiIndex: number): number {
  const group = mod(yearChiIndex, 4);
  // Thân-Tý-Thìn->Dậu(9); Tỵ-Dậu-Sửu->Ngọ(6); Dần-Ngọ-Tuất->Mão(3); Hợi-Mão-Mùi->Tý(0)
  const map = [9, 6, 3, 0];
  return map[group];
}

function getCoThanQuaTu(yearChiIndex: number): [number, number] {
  if (yearChiIndex === 11 || yearChiIndex === 0 || yearChiIndex === 1) {
    return [2, 10]; // Hợi-Tý-Sửu -> Dần, Tuất
  }
  if (yearChiIndex === 2 || yearChiIndex === 3 || yearChiIndex === 4) {
    return [5, 1]; // Dần-Mão-Thìn -> Tỵ, Sửu
  }
  if (yearChiIndex === 5 || yearChiIndex === 6 || yearChiIndex === 7) {
    return [8, 4]; // Tỵ-Ngọ-Mùi -> Thân, Thìn
  }
  return [11, 7]; // Thân-Dậu-Tuất -> Hợi, Mùi
}

function getHoaLinhStart(yearChiIndex: number): [number, number] {
  const group = mod(yearChiIndex, 4);
  // 0: Thân-Tý-Thìn -> Hỏa Dần(2), Linh Tuất(10)
  // 1: Tỵ-Dậu-Sửu -> Hỏa Mão(3), Linh Tuất(10)
  // 2: Dần-Ngọ-Tuất -> Hỏa Sửu(1), Linh Mão(3)
  // 3: Hợi-Mão-Mùi -> Hỏa Dậu(9), Linh Tuất(10)
  const hoaStart = [2, 3, 1, 9][group];
  const linhStart = [10, 10, 3, 10][group];
  return [hoaStart, linhStart];
}

/** Tuần Trung Không Vong theo Can Chi năm sinh */
export function calculateTuanKhong(yearCanIndex: number, yearChiIndex: number): [number, number] {
  const tuan1 = mod(yearChiIndex - yearCanIndex - 2, 12);
  const tuan2 = mod(tuan1 + 1, 12);
  return [tuan1, tuan2];
}

/** Triệt Lộ Không Vong theo Thiên Can năm sinh */
export function calculateTrietKhong(yearCanIndex: number): [number, number] {
  const pairIndex = 4 - (yearCanIndex % 5);
  const triet1 = pairIndex * 2;
  const triet2 = triet1 + 1;
  return [triet1, triet2];
}

export interface AuxStarsResult {
  byChi: Record<number, StarPlacement[]>;
  starChiMap: Record<string, number>;
  tuanChiPair: [number, number];
  trietChiPair: [number, number];
  tuHoaMapping: {
    loc: { starId: string; starName: string };
    quyen: { starId: string; starName: string };
    khoa: { starId: string; starName: string };
    ky: { starId: string; starName: string };
  };
}

export function placeAuxiliaryStars(params: {
  yearCanIndex: number;
  yearChiIndex: number;
  lunarMonth: number;
  lunarDay: number;
  hourChiIndex: number;
  cucNumber: 2 | 3 | 4 | 5 | 6;
  daiVanDirection: "thuan" | "nghich";
  mainStarChiMap: Record<string, number>;
}): AuxStarsResult {
  const {
    yearCanIndex,
    yearChiIndex,
    lunarMonth,
    lunarDay,
    hourChiIndex,
    cucNumber,
    daiVanDirection,
    mainStarChiMap,
  } = params;

  const byChi: Record<number, StarPlacement[]> = {};
  for (let i = 0; i < 12; i++) byChi[i] = [];

  const starChiMap: Record<string, number> = { ...mainStarChiMap };
  const dir = daiVanDirection === "thuan" ? 1 : -1;

  const add = (
    chi: number,
    star: {
      id: string;
      name: string;
      group: StarGroup;
      element: Element;
      nature: "cat" | "hung" | "trung_tinh";
      ruleId: string;
    }
  ) => {
    const pos = mod(chi, 12);
    byChi[pos].push({
      ...star,
      brightness: "khong_xet",
    });
    starChiMap[star.id] = pos;
  };

  // 1. Vòng Thái Tuế (12 sao, khởi từ Chi năm sinh đi thuận)
  VONG_THAI_TUE.forEach((s, idx) => {
    add(yearChiIndex + idx, {
      ...s,
      group: "vong_thai_tue",
      ruleId: "nam-phai.vong-thai-tue",
    });
  });

  // 2. Lộc Tồn, Kình Dương, Đà La & Vòng Bác Sĩ (12 sao)
  const locTonChi = LOC_TON_BY_CAN[yearCanIndex];
  add(locTonChi, {
    id: "loc_ton",
    name: "Lộc Tồn",
    group: "cat_tinh",
    element: "tho",
    nature: "cat",
    ruleId: "nam-phai.loc-ton",
  });
  add(locTonChi + 1, {
    id: "kinh_duong",
    name: "Kình Dương",
    group: "sat_tinh",
    element: "kim",
    nature: "hung",
    ruleId: "nam-phai.kinh-da",
  });
  add(locTonChi - 1, {
    id: "da_la",
    name: "Đà La",
    group: "sat_tinh",
    element: "kim",
    nature: "hung",
    ruleId: "nam-phai.kinh-da",
  });

  VONG_BAC_SI.forEach((s, idx) => {
    add(locTonChi + dir * idx, {
      ...s,
      group: "vong_bac_si",
      ruleId: "nam-phai.vong-bac-si",
    });
  });

  // 3. Vòng Tràng Sinh (12 sao theo Cục & Âm Dương Nam Nữ)
  const trangSinhStart = getTrangSinhStartChi(cucNumber);
  VONG_TRANG_SINH.forEach((s, idx) => {
    add(trangSinhStart + dir * idx, {
      id: s.id,
      name: s.name,
      group: "vong_trang_sinh",
      element: "tho",
      nature: s.nature,
      ruleId: "nam-phai.vong-trang-sinh",
    });
  });

  // 4. Lục Cát Tinh: Tả Phù, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt
  const taPhuChi = mod(4 + (lunarMonth - 1), 12);
  const huuBatChi = mod(10 - (lunarMonth - 1), 12);
  const vanXuongChi = mod(10 - hourChiIndex, 12);
  const vanKhucChi = mod(4 + hourChiIndex, 12);
  const [khoiChi, vietChi] = KHOI_VIET_BY_CAN[yearCanIndex];

  add(taPhuChi, {
    id: "ta_phu",
    name: "Tả Phù",
    group: "cat_tinh",
    element: "tho",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });
  add(huuBatChi, {
    id: "huu_bat",
    name: "Hữu Bật",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });
  add(vanXuongChi, {
    id: "van_xuong",
    name: "Văn Xương",
    group: "cat_tinh",
    element: "kim",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });
  add(vanKhucChi, {
    id: "van_khuc",
    name: "Văn Khúc",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });
  add(khoiChi, {
    id: "thien_khoi",
    name: "Thiên Khôi",
    group: "cat_tinh",
    element: "hoa",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });
  add(vietChi, {
    id: "thien_viet",
    name: "Thiên Việt",
    group: "cat_tinh",
    element: "hoa",
    nature: "cat",
    ruleId: "nam-phai.luc-cat",
  });

  // 5. Lục Sát Tinh (phần còn lại ngoài Kình/Đà): Địa Không, Địa Kiếp, Hỏa Tinh, Linh Tinh
  add(11 - hourChiIndex, {
    id: "dia_khong",
    name: "Địa Không",
    group: "sat_tinh",
    element: "hoa",
    nature: "hung",
    ruleId: "nam-phai.luc-sat",
  });
  add(11 + hourChiIndex, {
    id: "dia_kiep",
    name: "Địa Kiếp",
    group: "sat_tinh",
    element: "hoa",
    nature: "hung",
    ruleId: "nam-phai.luc-sat",
  });

  const [hoaStart, linhStart] = getHoaLinhStart(yearChiIndex);
  add(hoaStart + dir * hourChiIndex, {
    id: "hoa_tinh",
    name: "Hỏa Tinh",
    group: "sat_tinh",
    element: "hoa",
    nature: "hung",
    ruleId: "nam-phai.luc-sat",
  });
  add(linhStart - dir * hourChiIndex, {
    id: "linh_tinh",
    name: "Linh Tinh",
    group: "sat_tinh",
    element: "hoa",
    nature: "hung",
    ruleId: "nam-phai.luc-sat",
  });

  // 6. Phụ tinh trọng yếu theo Năm / Tháng / Ngày / Giờ
  add(getThienMaChi(yearChiIndex), {
    id: "thien_ma",
    name: "Thiên Mã",
    group: "cat_tinh",
    element: "hoa",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(getDaoHoaChi(yearChiIndex), {
    id: "dao_hoa",
    name: "Đào Hoa",
    group: "phu_tinh",
    element: "moc",
    nature: "trung_tinh",
    ruleId: "nam-phai.phu-tinh-nam",
  });

  const hongLoanChi = mod(3 - yearChiIndex, 12);
  add(hongLoanChi, {
    id: "hong_loan",
    name: "Hồng Loan",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(hongLoanChi + 6, {
    id: "thien_hy",
    name: "Thiên Hỷ",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });

  const [coThanChi, quaTuChi] = getCoThanQuaTu(yearChiIndex);
  add(coThanChi, {
    id: "co_than",
    name: "Cô Thần",
    group: "phu_tinh",
    element: "tho",
    nature: "hung",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(quaTuChi, {
    id: "qua_tu",
    name: "Quả Tú",
    group: "phu_tinh",
    element: "tho",
    nature: "hung",
    ruleId: "nam-phai.phu-tinh-nam",
  });

  // Long Trì, Phượng Các, Giải Thần
  add(4 + yearChiIndex, {
    id: "long_tri",
    name: "Long Trì",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(10 - yearChiIndex, {
    id: "phuong_cac",
    name: "Phượng Các",
    group: "cat_tinh",
    element: "moc",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(10 - yearChiIndex, {
    id: "giai_than",
    name: "Giải Thần",
    group: "cat_tinh",
    element: "moc",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-nam",
  });

  // Thiên Khốc / Thiên Hư
  add(6 - yearChiIndex, {
    id: "thien_khoc",
    name: "Thiên Khốc",
    group: "phu_tinh",
    element: "kim",
    nature: "hung",
    ruleId: "nam-phai.phu-tinh-nam",
  });
  add(6 + yearChiIndex, {
    id: "thien_hu",
    name: "Thiên Hư",
    group: "phu_tinh",
    element: "thuy",
    nature: "hung",
    ruleId: "nam-phai.phu-tinh-nam",
  });

  // Thiên Quan / Thiên Phúc
  add(THIEN_QUAN_BY_CAN[yearCanIndex], {
    id: "thien_quan",
    name: "Thiên Quan",
    group: "cat_tinh",
    element: "hoa",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-can",
  });
  add(THIEN_PHUC_BY_CAN[yearCanIndex], {
    id: "thien_phuc",
    name: "Thiên Phúc",
    group: "cat_tinh",
    element: "tho",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-can",
  });

  // Thiên Hình / Thiên Riêu / Thiên Y (theo tháng)
  add(9 + (lunarMonth - 1), {
    id: "thien_hinh",
    name: "Thiên Hình",
    group: "phu_tinh",
    element: "hoa",
    nature: "hung",
    ruleId: "nam-phai.phu-tinh-thang",
  });
  add(1 + (lunarMonth - 1), {
    id: "thien_rieu",
    name: "Thiên Riêu",
    group: "phu_tinh",
    element: "thuy",
    nature: "trung_tinh",
    ruleId: "nam-phai.phu-tinh-thang",
  });
  add(1 + (lunarMonth - 1), {
    id: "thien_y",
    name: "Thiên Y",
    group: "cat_tinh",
    element: "thuy",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-thang",
  });

  // Tam Thai, Bát Tọa, Ân Quang, Thiên Quý (theo ngày)
  add(taPhuChi + (lunarDay - 1), {
    id: "tam_thai",
    name: "Tam Thai",
    group: "cat_tinh",
    element: "tho",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-ngay",
  });
  add(huuBatChi - (lunarDay - 1), {
    id: "bat_toa",
    name: "Bát Tọa",
    group: "cat_tinh",
    element: "moc",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-ngay",
  });
  add(vanXuongChi + (lunarDay - 1) - 1, {
    id: "an_quang",
    name: "Ân Quang",
    group: "cat_tinh",
    element: "moc",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-ngay",
  });
  add(vanKhucChi - (lunarDay - 1) + 1, {
    id: "thien_quy",
    name: "Thiên Quý",
    group: "cat_tinh",
    element: "tho",
    nature: "cat",
    ruleId: "nam-phai.phu-tinh-ngay",
  });

  // 7. Tứ Hóa theo Thiên Can năm sinh (an sao Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ tại cung chứa sao gốc)
  const tuHoa = TU_HOA_BY_CAN[yearCanIndex];
  const tuHoaDefs: {
    type: TuHoaType;
    id: string;
    name: string;
    element: Element;
    nature: "cat" | "hung";
    targetStarId: string;
  }[] = [
    { type: "loc", id: "hoa_loc", name: "Hóa Lộc", element: "moc", nature: "cat", targetStarId: tuHoa.loc },
    { type: "quyen", id: "hoa_quyen", name: "Hóa Quyền", element: "moc", nature: "cat", targetStarId: tuHoa.quyen },
    { type: "khoa", id: "hoa_khoa", name: "Hóa Khoa", element: "thuy", nature: "cat", targetStarId: tuHoa.khoa },
    { type: "ky", id: "hoa_ky", name: "Hóa Kỵ", element: "thuy", nature: "hung", targetStarId: tuHoa.ky },
  ];

  for (const h of tuHoaDefs) {
    const chi = starChiMap[h.targetStarId];
    if (chi !== undefined) {
      add(chi, {
        id: h.id,
        name: h.name,
        group: "tu_hoa",
        element: h.element,
        nature: h.nature,
        ruleId: "nam-phai.tu-hoa",
      });
    }
  }

  // 8. Tuần & Triệt
  const tuanChiPair = calculateTuanKhong(yearCanIndex, yearChiIndex);
  const trietChiPair = calculateTrietKhong(yearCanIndex);

  return {
    byChi,
    starChiMap,
    tuanChiPair,
    trietChiPair,
    tuHoaMapping: {
      loc: { starId: tuHoa.loc, starName: STAR_ID_TO_NAME[tuHoa.loc] ?? tuHoa.loc },
      quyen: { starId: tuHoa.quyen, starName: STAR_ID_TO_NAME[tuHoa.quyen] ?? tuHoa.quyen },
      khoa: { starId: tuHoa.khoa, starName: STAR_ID_TO_NAME[tuHoa.khoa] ?? tuHoa.khoa },
      ky: { starId: tuHoa.ky, starName: STAR_ID_TO_NAME[tuHoa.ky] ?? tuHoa.ky },
    },
  };
}
