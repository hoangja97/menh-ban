export type CalendarType = 'SOLAR' | 'LUNAR';
export type GenderRule = 'MALE' | 'FEMALE';
export type TimeCertainty = 'EXACT' | 'UNCERTAIN' | 'UNKNOWN';
export type YinYang = 'YANG' | 'YIN';
export type FiveElement = 'KIM' | 'MOC' | 'THUY' | 'HOA' | 'THO';
export type CucValue = 2 | 3 | 4 | 5 | 6;

export type NightZiRule = 'NEXT_DAY' | 'SAME_DAY';
export type TuHoaSchool = 'NAM_PHAI' | 'TRUNG_CHAU';
export type StarBrightness = 'MIEU' | 'VUONG' | 'DAC' | 'BINH' | 'HAM';
export type TuHoaType = 'HOA_LOC' | 'HOA_QUYEN' | 'HOA_KHOA' | 'HOA_KY';

export interface BirthInput {
  displayName?: string;
  gender: GenderRule;
  calendarType: CalendarType;
  year: number;
  month: number; // 1..12
  day: number; // 1..31 (solar) hoặc 1..30 (lunar)
  isLeapMonth?: boolean; // Chỉ dùng khi calendarType === 'LUNAR'
  hour?: number; // 0..23
  minute?: number; // 0..59
  timezoneOffsetHours?: number; // Mặc định +7 (Việt Nam)
  timeCertainty: TimeCertainty;
  nightZiRule?: NightZiRule; // Mặc định 'NEXT_DAY' theo phổ thông Nam Phái
  tuHoaSchool?: TuHoaSchool; // Mặc định 'NAM_PHAI'
  targetYear?: number; // Năm Dương lịch/Âm lịch muốn xem Tiểu vận & Lưu niên
}

export interface LunarDate {
  year: number;
  month: number; // 1..12
  day: number; // 1..30
  isLeapMonth: boolean;
}

export interface ValidationWarning {
  code:
    | 'UNKNOWN_BIRTH_HOUR'
    | 'UNCERTAIN_BIRTH_HOUR'
    | 'BOUNDARY_HOUR'
    | 'NIGHT_ZI_TRANSITION'
    | 'LEAP_MONTH_RULE_NOTICE'
    | 'UNVERIFIED_MODULE_PENDING';
  severity: 'INFO' | 'WARNING';
  message: string;
}

export type StarGroup =
  | 'TU_VI_RING'
  | 'THIEN_PHU_RING'
  | 'LUC_CAT'
  | 'LUC_SAT'
  | 'THAI_TUE_RING'
  | 'BAC_SI_RING'
  | 'TRUONG_SINH_RING'
  | 'PHU_TINH_KHAC'
  | 'TU_HOA'
  | 'LUU_NIEN';

export interface StarPlacement {
  code: string;
  name: string;
  category: 'CHINH_TINH' | 'PHU_TINH';
  group: StarGroup;
  element: FiveElement;
  brightness?: StarBrightness;
  tuHoa?: TuHoaType;
}

export interface CachCucItem {
  code: string;
  name: string;
  rating: 'TOT' | 'BINH_HOA' | 'XAU';
  description: string;
}

export interface CanLuongResult {
  luong: number;
  chi: number;
  totalChi: number;
  rating: string;
  description: string;
}

export interface AnnualCycleInfo {
  targetYear: number;
  targetYearCanIndex: number;
  targetYearCanName: string;
  targetYearChiIndex: number;
  targetYearChiName: string;
  nominalAge: number; // Tuổi mụ (targetYear - lunarBirthYear + 1)
  daiVanChiIndex: number | null;
  daiVanPalaceName: string | null;
  tieuVanChiIndex: number;
  tieuVanPalaceName: string;
  luuThaiTueChiIndex: number;
  luuTuHoa: Array<{ type: TuHoaType; starCode: string; starName: string }>;
  luuNienStarsByChi: Record<number, string[]>;
  monthlyChiIndices: number[]; // Chỉ số Địa Chi của 12 tháng Lưu niên (index 0 = Tháng 1)
}

export interface PalaceData {
  chiIndex: number; // 0 (Tý) .. 11 (Hợi)
  chiName: string;
  canIndex: number; // 0 (Giáp) .. 9 (Quý)
  canName: string;
  palaceKey: string;
  palaceName: string;
  isMenh: boolean;
  isThan: boolean;
  majorCycleStartAge: number;
  majorCycleEndAge: number;
  hasTuan: boolean;
  hasTriet: boolean;
  stars: StarPlacement[];
}

export interface TuViChartResult {
  metadata: {
    engineVersion: string;
    school: string;
    references: string[];
    implementedModules: string[];
    pendingVerificationModules: string[];
  };
  inputSummary: {
    displayName?: string;
    gender: GenderRule;
    calendarType: CalendarType;
    timezoneOffsetHours: number;
    timeCertainty: TimeCertainty;
    nightZiRule: NightZiRule;
  };
  lunarDate: LunarDate;
  hourChiIndex: number | null;
  hourChiName: string | null;
  yearCanIndex: number;
  yearCanName: string;
  yearChiIndex: number;
  yearChiName: string;
  yinYang: YinYang;
  yinYangLabel: string; // Dương Nam, Âm Nữ...
  majorCycleDirection: 1 | -1;
  napAm: {
    element: FiveElement;
    name: string;
  };
  cuc: {
    value: CucValue;
    element: FiveElement;
    name: string;
  };
  menhChiIndex: number | null;
  thanChiIndex: number | null;
  thanCuPalaceName: string | null;
  chuMenh: string | null;
  chuThan: string | null;
  laiNhanChiIndex: number | null;
  laiNhanPalaceName: string | null;
  cucMenhRelation: string | null;
  canLuong: CanLuongResult | null;
  tuanChiIndices: [number, number];
  trietChiIndices: [number, number];
  cachCucList: CachCucItem[];
  palaces: PalaceData[]; // Rỗng nếu thiếu giờ sinh (không giả lập)
  annualCycle?: AnnualCycleInfo; // Có khi truyền targetYear và có giờ sinh
  warnings: ValidationWarning[];
}
