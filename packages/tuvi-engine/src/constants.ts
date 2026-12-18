import { CucValue, FiveElement, StarBrightness, TuHoaSchool, TuHoaType } from './types';

export const THIEN_CAN = [
  'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu',
  'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý',
] as const;

export const DIA_CHI = [
  'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ',
  'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi',
] as const;

/**
 * Thứ tự 12 cung theo chiều THUẬN (tăng dần Địa Chi từ cung Mệnh).
 * Lưu ý: Truyền thống đọc theo chiều nghịch là Mệnh -> Huynh Đệ -> Phu Thê...,
 * tương đương đi thuận (+1 Địa Chi) sẽ là Mệnh -> Phụ Mẫu -> Phúc Đức...
 */
export const TWELVE_PALACES_CLOCKWISE = [
  { key: 'MENH', name: 'Mệnh' },
  { key: 'PHU_MAU', name: 'Phụ Mẫu' },
  { key: 'PHUC_DUC', name: 'Phúc Đức' },
  { key: 'DIEN_TRACH', name: 'Điền Trạch' },
  { key: 'QUAN_LOC', name: 'Quan Lộc' },
  { key: 'NO_BOC', name: 'Nô Bộc' },
  { key: 'THIEN_DI', name: 'Thiên Di' },
  { key: 'TAT_ACH', name: 'Tật Ách' },
  { key: 'TAI_BACH', name: 'Tài Bạch' },
  { key: 'TU_TUC', name: 'Tử Tức' },
  { key: 'PHU_THE', name: 'Phu Thê' },
  { key: 'HUYNH_DE', name: 'Huynh Đệ' },
] as const;

export const CUC_BY_ELEMENT: Record<FiveElement, { value: CucValue; name: string }> = {
  THUY: { value: 2, name: 'Thủy Nhị Cục' },
  MOC: { value: 3, name: 'Mộc Tam Cục' },
  KIM: { value: 4, name: 'Kim Tứ Cục' },
  THO: { value: 5, name: 'Thổ Ngũ Cục' },
  HOA: { value: 6, name: 'Hỏa Lục Cục' },
};

/**
 * 30 cặp Nạp Âm theo chu kỳ 60 Hoa Giáp (mỗi 2 năm liên tiếp chung 1 Nạp Âm).
 * Chỉ số = floor(sexagenaryIndex / 2), với Giáp Tý = 0.
 */
export const NAP_AM_TABLE: ReadonlyArray<{ name: string; element: FiveElement }> = [
  { name: 'Hải Trung Kim', element: 'KIM' },
  { name: 'Lư Trung Hỏa', element: 'HOA' },
  { name: 'Đại Lâm Mộc', element: 'MOC' },
  { name: 'Lộ Bàng Thổ', element: 'THO' },
  { name: 'Kiếm Phong Kim', element: 'KIM' },
  { name: 'Sơn Đầu Hỏa', element: 'HOA' },
  { name: 'Giản Hạ Thủy', element: 'THUY' },
  { name: 'Thành Đầu Thổ', element: 'THO' },
  { name: 'Bạch Lạp Kim', element: 'KIM' },
  { name: 'Dương Liễu Mộc', element: 'MOC' },
  { name: 'Tuyền Trung Thủy', element: 'THUY' },
  { name: 'Ốc Thượng Thổ', element: 'THO' },
  { name: 'Tích Lịch Hỏa', element: 'HOA' },
  { name: 'Tùng Bách Mộc', element: 'MOC' },
  { name: 'Trường Lưu Thủy', element: 'THUY' },
  { name: 'Sa Trung Kim', element: 'KIM' },
  { name: 'Sơn Hạ Hỏa', element: 'HOA' },
  { name: 'Bình Địa Mộc', element: 'MOC' },
  { name: 'Bích Thượng Thổ', element: 'THO' },
  { name: 'Kim Bạch Kim', element: 'KIM' },
  { name: 'Phúc Đăng Hỏa', element: 'HOA' },
  { name: 'Thiên Hà Thủy', element: 'THUY' },
  { name: 'Đại Trạch Thổ', element: 'THO' },
  { name: 'Thoa Xuyến Kim', element: 'KIM' },
  { name: 'Tang Đố Mộc', element: 'MOC' },
  { name: 'Đại Khê Thủy', element: 'THUY' },
  { name: 'Sa Trung Thổ', element: 'THO' },
  { name: 'Thiên Thượng Hỏa', element: 'HOA' },
  { name: 'Thạch Lựu Mộc', element: 'MOC' },
  { name: 'Đại Hải Thủy', element: 'THUY' },
];

/**
 * Bảng Miếu / Vượng / Đắc / Bình / Hãm của 14 Chính Tinh tại 12 cung Địa Chi (0=Tý .. 11=Hợi).
 * Tham chiếu: Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang).
 */
export const MAJOR_STAR_BRIGHTNESS: Record<string, ReadonlyArray<StarBrightness>> = {
  //                Tý     Sửu    Dần    Mão    Thìn   Tỵ     Ngọ    Mùi    Thân   Dậu    Tuất   Hợi
  TU_VI:      ['BINH', 'MIEU', 'MIEU', 'VUONG', 'DAC', 'VUONG', 'MIEU', 'MIEU', 'VUONG', 'DAC', 'DAC', 'VUONG'],
  THIEN_CO:   ['MIEU', 'HAM',  'VUONG', 'MIEU', 'VUONG', 'BINH', 'MIEU', 'HAM',  'VUONG', 'MIEU', 'VUONG', 'BINH'],
  THAI_DUONG: ['HAM',  'HAM',  'VUONG', 'MIEU', 'VUONG', 'MIEU', 'MIEU', 'DAC',  'BINH',  'HAM',  'HAM',  'HAM'],
  VU_KHUC:    ['VUONG','MIEU', 'DAC',  'HAM',   'MIEU', 'BINH',  'VUONG','MIEU', 'DAC',   'VUONG','MIEU', 'BINH'],
  THIEN_DONG: ['VUONG','HAM',  'DAC',  'MIEU',  'BINH', 'MIEU',  'HAM',  'HAM',  'VUONG', 'BINH', 'BINH', 'MIEU'],
  LIEM_TRINH: ['BINH', 'DAC',  'MIEU', 'BINH',  'DAC',  'HAM',   'BINH', 'MIEU', 'MIEU',  'BINH', 'DAC',  'HAM'],
  THIEN_PHU:  ['MIEU', 'MIEU', 'MIEU', 'BINH',  'MIEU', 'DAC',   'VUONG','MIEU', 'DAC',   'BINH', 'MIEU', 'DAC'],
  THAI_AM:    ['MIEU', 'MIEU', 'HAM',  'HAM',   'HAM',  'HAM',   'HAM',  'DAC',  'DAC',   'VUONG','VUONG','MIEU'],
  THAM_LANG:  ['VUONG','MIEU', 'DAC',  'BINH',  'MIEU', 'HAM',   'VUONG','MIEU', 'DAC',   'BINH', 'MIEU', 'HAM'],
  CU_MON:     ['VUONG','HAM',  'MIEU', 'MIEU',  'BINH', 'BINH',  'VUONG','HAM',  'MIEU',  'MIEU', 'BINH', 'VUONG'],
  THIEN_TUONG:['VUONG','DAC',  'MIEU', 'HAM',   'DAC',  'DAC',   'VUONG','DAC',  'MIEU',  'HAM',  'DAC',  'DAC'],
  THIEN_LUONG:['MIEU', 'VUONG','MIEU', 'MIEU',  'VUONG','HAM',   'MIEU', 'VUONG','HAM',   'DAC',  'VUONG','HAM'],
  THAT_SAT:   ['MIEU', 'DAC',  'MIEU', 'HAM',   'DAC',  'BINH',  'MIEU', 'DAC',  'MIEU',  'HAM',  'DAC',  'BINH'],
  PHA_QUAN:   ['MIEU', 'VUONG','DAC',  'HAM',   'VUONG','BINH',  'MIEU', 'VUONG','DAC',   'HAM',  'VUONG','BINH'],
};

export const TU_HOA_LABELS: Record<TuHoaType, string> = {
  HOA_LOC: 'Hóa Lộc',
  HOA_QUYEN: 'Hóa Quyền',
  HOA_KHOA: 'Hóa Khoa',
  HOA_KY: 'Hóa Kỵ',
};

/**
 * Bảng Tứ Hóa theo Thiên Can (0=Giáp .. 9=Quý), hỗ trợ cấu hình trường phái.
 * - NAM_PHAI (mặc định): Canh = Nhật Vũ Âm Đồng; Nhâm = Lương Tử Phủ Vũ.
 * - TRUNG_CHAU: Canh = Nhật Vũ Đồng Âm; Nhâm = Lương Tử Tả Vũ (tùy biến).
 */
export const TU_HOA_TABLES: Record<
  TuHoaSchool,
  ReadonlyArray<{ HOA_LOC: string; HOA_QUYEN: string; HOA_KHOA: string; HOA_KY: string }>
> = {
  NAM_PHAI: [
    { HOA_LOC: 'LIEM_TRINH', HOA_QUYEN: 'PHA_QUAN',   HOA_KHOA: 'VU_KHUC',    HOA_KY: 'THAI_DUONG' }, // 0 Giáp
    { HOA_LOC: 'THIEN_CO',   HOA_QUYEN: 'THIEN_LUONG',HOA_KHOA: 'TU_VI',      HOA_KY: 'THAI_AM' },    // 1 Ất
    { HOA_LOC: 'THIEN_DONG', HOA_QUYEN: 'THIEN_CO',   HOA_KHOA: 'VAN_XUONG',  HOA_KY: 'LIEM_TRINH' }, // 2 Bính
    { HOA_LOC: 'THAI_AM',    HOA_QUYEN: 'THIEN_DONG', HOA_KHOA: 'THIEN_CO',   HOA_KY: 'CU_MON' },     // 3 Đinh
    { HOA_LOC: 'THAM_LANG',  HOA_QUYEN: 'THAI_AM',    HOA_KHOA: 'HUU_BAT',    HOA_KY: 'THIEN_CO' },   // 4 Mậu
    { HOA_LOC: 'VU_KHUC',    HOA_QUYEN: 'THAM_LANG',  HOA_KHOA: 'THIEN_LUONG',HOA_KY: 'VAN_KHUC' },   // 5 Kỷ
    { HOA_LOC: 'THAI_DUONG', HOA_QUYEN: 'VU_KHUC',    HOA_KHOA: 'THAI_AM',    HOA_KY: 'THIEN_DONG' }, // 6 Canh
    { HOA_LOC: 'CU_MON',     HOA_QUYEN: 'THAI_DUONG', HOA_KHOA: 'VAN_KHUC',   HOA_KY: 'VAN_XUONG' },  // 7 Tân
    { HOA_LOC: 'THIEN_LUONG',HOA_QUYEN: 'TU_VI',      HOA_KHOA: 'THIEN_PHU',  HOA_KY: 'VU_KHUC' },    // 8 Nhâm
    { HOA_LOC: 'PHA_QUAN',   HOA_QUYEN: 'CU_MON',     HOA_KHOA: 'THAI_AM',    HOA_KY: 'THAM_LANG' },  // 9 Quý
  ],
  TRUNG_CHAU: [
    { HOA_LOC: 'LIEM_TRINH', HOA_QUYEN: 'PHA_QUAN',   HOA_KHOA: 'VU_KHUC',    HOA_KY: 'THAI_DUONG' },
    { HOA_LOC: 'THIEN_CO',   HOA_QUYEN: 'THIEN_LUONG',HOA_KHOA: 'TU_VI',      HOA_KY: 'THAI_AM' },
    { HOA_LOC: 'THIEN_DONG', HOA_QUYEN: 'THIEN_CO',   HOA_KHOA: 'VAN_XUONG',  HOA_KY: 'LIEM_TRINH' },
    { HOA_LOC: 'THAI_AM',    HOA_QUYEN: 'THIEN_DONG', HOA_KHOA: 'THIEN_CO',   HOA_KY: 'CU_MON' },
    { HOA_LOC: 'THAM_LANG',  HOA_QUYEN: 'THAI_AM',    HOA_KHOA: 'HUU_BAT',    HOA_KY: 'THIEN_CO' },
    { HOA_LOC: 'VU_KHUC',    HOA_QUYEN: 'THAM_LANG',  HOA_KHOA: 'THIEN_LUONG',HOA_KY: 'VAN_KHUC' },
    { HOA_LOC: 'THAI_DUONG', HOA_QUYEN: 'VU_KHUC',    HOA_KHOA: 'THIEN_DONG', HOA_KY: 'THAI_AM' },
    { HOA_LOC: 'CU_MON',     HOA_QUYEN: 'THAI_DUONG', HOA_KHOA: 'VAN_KHUC',   HOA_KY: 'VAN_XUONG' },
    { HOA_LOC: 'THIEN_LUONG',HOA_QUYEN: 'TU_VI',      HOA_KHOA: 'TA_PHU',     HOA_KY: 'VU_KHUC' },
    { HOA_LOC: 'PHA_QUAN',   HOA_QUYEN: 'CU_MON',     HOA_KHOA: 'THAI_AM',    HOA_KY: 'THAM_LANG' },
  ],
};
