export type Element = "kim" | "moc" | "thuy" | "hoa" | "tho";

export type Polarity = "duong" | "am";

export type Gender = "male" | "female";

export type CalendarType = "solar" | "lunar";

export type HourStatus = "exact" | "uncertain" | "unknown";

export type PalaceKey =
  | "menh"
  | "phu_mau"
  | "phuc_duc"
  | "dien_trach"
  | "quan_loc"
  | "no_boc"
  | "thien_di"
  | "tat_ach"
  | "tai_bach"
  | "tu_tuc"
  | "phu_the"
  | "huynh_de";

export type StarGroup =
  | "chinh_tinh"
  | "cat_tinh"
  | "sat_tinh"
  | "tu_hoa"
  | "vong_thai_tue"
  | "vong_bac_si"
  | "vong_trang_sinh"
  | "phu_tinh"
  | "tuan_triet"
  | "luu_nien";

export type StarBrightness =
  | "mieu"
  | "vuong"
  | "dac"
  | "binh"
  | "ham"
  | "khong_xet";

export type TuHoaType = "loc" | "quyen" | "khoa" | "ky";

export interface BirthInput {
  displayName?: string;
  gender: Gender;
  calendarType: CalendarType;
  year: number;
  month: number;
  day: number;
  isLeapMonth?: boolean;
  hour?: number | null;
  minute?: number | null;
  /** Optional explicit Chi index (0=Tý..11=Hợi) used when testing candidate hours */
  hourChiOverride?: number | null;
  hourStatus: HourStatus;
  timezoneOffset: number;
  birthPlace?: string;
  viewYear?: number;
}

export interface SolarDate {
  year: number;
  month: number;
  day: number;
}

export interface LunarDate {
  year: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
  julianDayNumber: number;
}

export type WarningCode =
  | "MISSING_BIRTH_HOUR"
  | "UNCERTAIN_BIRTH_HOUR"
  | "LATE_TY_ROLLOVER"
  | "LEAP_MONTH_CONVENTION"
  | "INCOMPLETE_RULES_NOTICE";

export interface InputWarning {
  code: WarningCode;
  severity: "info" | "warning" | "critical";
  title: string;
  message: string;
}

export interface StarPlacement {
  id: string;
  name: string;
  group: StarGroup;
  element: Element;
  nature: "cat" | "hung" | "trung_tinh";
  brightness: StarBrightness;
  tuHoaTags?: TuHoaType[];
  ruleId: string;
}

export interface PalaceData {
  chiIndex: number;
  chiName: string;
  canIndex: number;
  canName: string;
  canChi: string;
  palaceKey: PalaceKey;
  palaceName: string;
  isMenh: boolean;
  isThan: boolean;
  daiVanStartAge: number;
  daiVanEndAge: number;
  mainStars: StarPlacement[];
  auxStars: StarPlacement[];
  tuanKhong: boolean;
  trietKhong: boolean;
}

export interface DaiVanCycle {
  palaceChi: number;
  palaceKey: PalaceKey;
  palaceName: string;
  canChi: string;
  startAge: number;
  endAge: number;
  direction: "thuan" | "nghich";
  ruleNote: string;
}

export interface TieuVanCycle {
  palaceChi: number;
  palaceKey: PalaceKey;
  palaceName: string;
  chiName: string;
  direction: "thuan" | "nghich";
  ruleNote: string;
}

export interface LuuNienCycle {
  palaceChi: number;
  palaceKey: PalaceKey;
  palaceName: string;
  chiName: string;
  transitStarsByChi: Record<number, StarPlacement[]>;
  tuHoa: {
    loc: string;
    quyen: string;
    khoa: string;
    ky: string;
  };
  ruleNote: string;
}

export interface AnnualCycleData {
  targetYear: number;
  targetYearCanIndex: number;
  targetYearChiIndex: number;
  targetYearCanChi: string;
  lunarAge: number;
  daiVan: DaiVanCycle | null;
  tieuVan: TieuVanCycle;
  luuNien: LuuNienCycle;
}

export interface ChartRuleMeta {
  schoolId: string;
  schoolName: string;
  primaryReference: string;
  calendarReference: string;
  verifiedModules: string[];
  unverifiedOrPlanned: string[];
}

export interface TuViChart {
  id?: string;
  createdAt?: string;
  input: BirthInput;
  displayName: string;
  solarDate: SolarDate;
  lunarDate: LunarDate;
  effectiveLunarDate: LunarDate;
  hourChiIndex: number | null;
  hourChiName: string;
  hourRangeLabel: string;
  isComplete: boolean;
  yearCanIndex: number;
  yearChiIndex: number;
  yearCanChi: string;
  monthCanChi: string;
  dayCanChi: string;
  hourCanChi: string | null;
  yinYangLabel: string;
  polarity: Polarity;
  daiVanDirection: "thuan" | "nghich";
  amDuongThuanNghichLy: string;
  napAmName: string;
  banMenhElement: Element;
  cucNumber: 2 | 3 | 4 | 5 | 6;
  cucName: string;
  cucElement: Element;
  menhCucRelation: string;
  menhChi: number;
  thanChi: number;
  thanPalaceKey: PalaceKey;
  thanPalaceName: string;
  menhChu: string;
  thanChu: string;
  tuanChiPair: [number, number];
  trietChiPair: [number, number];
  tuHoaByYear: {
    loc: string;
    quyen: string;
    khoa: string;
    ky: string;
  };
  palaces: PalaceData[];
  annualCycle: AnnualCycleData;
  warnings: InputWarning[];
  ruleMeta: ChartRuleMeta;
}

export interface InterpretationSection {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  summary: string;
  relatedPalaces: { chiIndex: number; palaceName: string; canChi: string }[];
  relatedStars: string[];
  basis: string[];
  strengths: string[];
  cautions: string[];
  advice: string[];
}

export interface AnnualFortuneSection {
  key: "overview" | "career" | "finance" | "love" | "family" | "timing";
  title: string;
  content: string;
  astrologicalBasis: string[];
}

export interface AnnualFortuneReport {
  targetYear: number;
  targetYearCanChi: string;
  lunarAge: number;
  cycleSeparationNote: string;
  cycle: AnnualCycleData;
  sections: AnnualFortuneSection[];
  keyMonthsToWatch: { lunarMonth: number; chiName: string; focus: string }[];
}

export interface SavedChartRecord {
  id: string;
  displayName: string;
  gender: Gender;
  calendarType: CalendarType;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  isLeapMonth: boolean;
  birthHour: number | null;
  birthMinute: number | null;
  hourStatus: HourStatus;
  timezoneOffset: number;
  birthPlace: string | null;
  schoolId: string;
  chart: TuViChart;
  createdAt: string;
  updatedAt: string;
}

export interface SavedChartSummary {
  id: string;
  displayName: string;
  gender: Gender;
  solarDateLabel: string;
  lunarDateLabel: string;
  yearCanChi: string;
  napAmName: string;
  cucName: string;
  hourStatus: HourStatus;
  createdAt: string;
}

export interface AiChatMessage {
  id: string;
  chartId: string;
  role: "user" | "assistant";
  content: string;
  provider: string;
  createdAt: string;
}
