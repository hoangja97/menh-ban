export type InterpretationCategoryKey =
  | 'TONG_QUAN'
  | 'TINH_CACH'
  | 'SU_NGHIEP'
  | 'TAI_CHINH'
  | 'TINH_DUYEN'
  | 'GIA_DINH'
  | 'SUC_KHOE'
  | 'VAN_TRINH';

export interface InterpretationSection {
  key: InterpretationCategoryKey;
  title: string;
  available: boolean;
  palacesUsed: string[];
  starsCited: string[];
  summary: string;
  positives: string[];
  cautions: string[];
  advice: string;
}

export interface ChartInterpretationResult {
  engineVersion: string;
  isPartialDueToUnknownHour: boolean;
  sections: InterpretationSection[];
}
