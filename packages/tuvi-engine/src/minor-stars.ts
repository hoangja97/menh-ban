import { TU_HOA_TABLES } from './constants';
import { mod } from './core-calculator';
import { CucValue, FiveElement, StarPlacement, TuHoaSchool, TuHoaType } from './types';

export interface MinorStarInput {
  yearCanIndex: number;
  yearChiIndex: number;
  lunarMonth: number;
  hourChiIndex: number;
  cucValue: CucValue;
  majorCycleDirection: 1 | -1;
}

const LOC_TON_BY_CAN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0] as const;

const KHOI_VIET_BY_CAN: ReadonlyArray<{ khoi: number; viet: number }> = [
  { khoi: 1, viet: 7 },  // Giáp
  { khoi: 0, viet: 8 },  // Ất
  { khoi: 11, viet: 9 }, // Bính
  { khoi: 11, viet: 9 }, // Đinh
  { khoi: 1, viet: 7 },  // Mậu
  { khoi: 0, viet: 8 },  // Kỷ
  { khoi: 1, viet: 7 },  // Canh
  { khoi: 6, viet: 2 },  // Tân
  { khoi: 3, viet: 5 },  // Nhâm
  { khoi: 3, viet: 5 },  // Quý
];

const THAI_TUE_RING: ReadonlyArray<{ code: string; name: string; element: FiveElement }> = [
  { code: 'THAI_TUE', name: 'Thái Tuế', element: 'HOA' },
  { code: 'THIEU_DUONG', name: 'Thiếu Dương', element: 'HOA' },
  { code: 'TANG_MON', name: 'Tang Môn', element: 'MOC' },
  { code: 'THIEU_AM', name: 'Thiếu Âm', element: 'THUY' },
  { code: 'QUAN_PHU_TUE', name: 'Quan Phù', element: 'HOA' },
  { code: 'TU_PHU', name: 'Tử Phù', element: 'HOA' },
  { code: 'TUE_PHA', name: 'Tuế Phá', element: 'HOA' },
  { code: 'LONG_DUC', name: 'Long Đức', element: 'THUY' },
  { code: 'BACH_HO', name: 'Bạch Hổ', element: 'KIM' },
  { code: 'PHUC_DUC', name: 'Phúc Đức', element: 'THO' },
  { code: 'DIEU_KHACH', name: 'Điếu Khách', element: 'HOA' },
  { code: 'TRUC_PHU', name: 'Trực Phù', element: 'HOA' },
];

const BAC_SI_RING: ReadonlyArray<{ code: string; name: string; element: FiveElement }> = [
  { code: 'BAC_SI', name: 'Bác Sĩ', element: 'THUY' },
  { code: 'LUC_SI', name: 'Lực Sĩ', element: 'HOA' },
  { code: 'THANH_LONG', name: 'Thanh Long', element: 'THUY' },
  { code: 'TIEU_HAO', name: 'Tiểu Hao', element: 'HOA' },
  { code: 'TUONG_QUAN', name: 'Tướng Quân', element: 'MOC' },
  { code: 'TAU_THU', name: 'Tấu Thư', element: 'KIM' },
  { code: 'PHI_LIEM', name: 'Phi Liêm', element: 'HOA' },
  { code: 'HY_THAN', name: 'Hỷ Thần', element: 'HOA' },
  { code: 'BENH_PHU', name: 'Bệnh Phù', element: 'THO' },
  { code: 'DAI_HAO', name: 'Đại Hao', element: 'HOA' },
  { code: 'PHUC_BINH', name: 'Phục Binh', element: 'HOA' },
  { code: 'QUAN_PHU_BS', name: 'Quan Phủ', element: 'HOA' },
];

const TRUONG_SINH_RING: ReadonlyArray<{ code: string; name: string; element: FiveElement }> = [
  { code: 'TRUONG_SINH', name: 'Trường Sinh', element: 'THUY' },
  { code: 'MOC_DUC', name: 'Mộc Dục', element: 'THUY' },
  { code: 'QUAN_DOI', name: 'Quan Đới', element: 'KIM' },
  { code: 'LAM_QUAN', name: 'Lâm Quan', element: 'KIM' },
  { code: 'DE_VUONG', name: 'Đế Vượng', element: 'KIM' },
  { code: 'SUY', name: 'Suy', element: 'THUY' },
  { code: 'BENH', name: 'Bệnh', element: 'HOA' },
  { code: 'TU', name: 'Tử', element: 'HOA' },
  { code: 'MO', name: 'Mộ', element: 'THO' },
  { code: 'TUYET', name: 'Tuyệt', element: 'THO' },
  { code: 'THAI', name: 'Thai', element: 'THO' },
  { code: 'DUONG', name: 'Dưỡng', element: 'MOC' },
];

function getHoaLinhBase(yearChiIndex: number): { hoaBase: number; linhBase: number } {
  const mod4 = yearChiIndex % 4;
  // 0: Thân(8) Tý(0) Thìn(4); 1: Tỵ(5) Dậu(9) Sửu(1); 2: Dần(2) Ngọ(6) Tuất(10); 3: Hợi(11) Mão(3) Mùi(7)
  if (mod4 === 2) return { hoaBase: 1, linhBase: 3 };  // Dần Ngọ Tuất -> Hỏa Sửu(1), Linh Mão(3)
  if (mod4 === 0) return { hoaBase: 2, linhBase: 10 }; // Thân Tý Thìn -> Hỏa Dần(2), Linh Tuất(10)
  if (mod4 === 1) return { hoaBase: 3, linhBase: 10 }; // Tỵ Dậu Sửu -> Hỏa Mão(3), Linh Tuất(10)
  return { hoaBase: 9, linhBase: 10 };                 // Hợi Mão Mùi -> Hỏa Dậu(9), Linh Tuất(10)
}

function getTruongSinhStart(cucValue: CucValue): number {
  switch (cucValue) {
    case 2:
    case 5:
      return 8; // Thủy, Thổ khởi Thân
    case 3:
      return 11; // Mộc khởi Hợi
    case 4:
      return 5; // Kim khởi Tỵ
    case 6:
      return 2; // Hỏa khởi Dần
  }
}

/** An hệ thống Phụ tinh chuẩn Nam Phái vào 12 cung (chiIndex 0..11). */
export function placeMinorStars(
  input: MinorStarInput,
  existingMap?: Map<number, StarPlacement[]>
): Map<number, StarPlacement[]> {
  const map = existingMap ?? new Map<number, StarPlacement[]>();
  for (let i = 0; i < 12; i++) {
    if (!map.has(i)) map.set(i, []);
  }

  const add = (chiIdx: number, star: StarPlacement) => {
    map.get(mod(chiIdx, 12))!.push(star);
  };

  // 1. Lục Cát (Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt)
  add(4 + (input.lunarMonth - 1), {
    code: 'TA_PHU', name: 'Tả Phụ', category: 'PHU_TINH', group: 'LUC_CAT', element: 'THO',
  });
  add(10 - (input.lunarMonth - 1), {
    code: 'HUU_BAT', name: 'Hữu Bật', category: 'PHU_TINH', group: 'LUC_CAT', element: 'THUY',
  });
  add(10 - input.hourChiIndex, {
    code: 'VAN_XUONG', name: 'Văn Xương', category: 'PHU_TINH', group: 'LUC_CAT', element: 'KIM',
  });
  add(4 + input.hourChiIndex, {
    code: 'VAN_KHUC', name: 'Văn Khúc', category: 'PHU_TINH', group: 'LUC_CAT', element: 'THUY',
  });
  const khoiViet = KHOI_VIET_BY_CAN[input.yearCanIndex];
  add(khoiViet.khoi, {
    code: 'THIEN_KHOI', name: 'Thiên Khôi', category: 'PHU_TINH', group: 'LUC_CAT', element: 'HOA',
  });
  add(khoiViet.viet, {
    code: 'THIEN_VIET', name: 'Thiên Việt', category: 'PHU_TINH', group: 'LUC_CAT', element: 'HOA',
  });

  // 2. Lộc Tồn & Lục Sát (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp)
  const locTonPos = LOC_TON_BY_CAN[input.yearCanIndex];
  add(locTonPos, {
    code: 'LOC_TON', name: 'Lộc Tồn', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THO',
  });
  add(locTonPos + 1, {
    code: 'KINH_DUONG', name: 'Kình Dương', category: 'PHU_TINH', group: 'LUC_SAT', element: 'KIM',
  });
  add(locTonPos - 1, {
    code: 'DA_LA', name: 'Đà La', category: 'PHU_TINH', group: 'LUC_SAT', element: 'KIM',
  });

  const { hoaBase, linhBase } = getHoaLinhBase(input.yearChiIndex);
  const hoaPos = hoaBase + input.majorCycleDirection * input.hourChiIndex;
  const linhPos = linhBase - input.majorCycleDirection * input.hourChiIndex;
  add(hoaPos, {
    code: 'HOA_TINH', name: 'Hỏa Tinh', category: 'PHU_TINH', group: 'LUC_SAT', element: 'HOA',
  });
  add(linhPos, {
    code: 'LINH_TINH', name: 'Linh Tinh', category: 'PHU_TINH', group: 'LUC_SAT', element: 'HOA',
  });
  add(11 + input.hourChiIndex, {
    code: 'DIA_KIEP', name: 'Địa Kiếp', category: 'PHU_TINH', group: 'LUC_SAT', element: 'HOA',
  });
  add(11 - input.hourChiIndex, {
    code: 'DIA_KHONG', name: 'Địa Không', category: 'PHU_TINH', group: 'LUC_SAT', element: 'HOA',
  });

  // 3. Các Phụ tinh quan trọng khác theo Chi năm sinh
  const mod4 = input.yearChiIndex % 4;
  const thienMaPos = mod4 === 2 ? 8 : mod4 === 0 ? 2 : mod4 === 1 ? 11 : 5;
  const daoHoaPos = mod4 === 2 ? 3 : mod4 === 0 ? 9 : mod4 === 1 ? 6 : 0;
  add(thienMaPos, {
    code: 'THIEN_MA', name: 'Thiên Mã', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'HOA',
  });
  add(daoHoaPos, {
    code: 'DAO_HOA', name: 'Đào Hoa', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'MOC',
  });

  const hongLoanPos = mod(3 - input.yearChiIndex, 12);
  add(hongLoanPos, {
    code: 'HONG_LOAN', name: 'Hồng Loan', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THUY',
  });
  add(hongLoanPos + 6, {
    code: 'THIEN_HY', name: 'Thiên Hỷ', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THUY',
  });
  add(6 - input.yearChiIndex, {
    code: 'THIEN_KHOC', name: 'Thiên Khốc', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'KIM',
  });
  add(6 + input.yearChiIndex, {
    code: 'THIEN_HU', name: 'Thiên Hư', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THUY',
  });
  add(4 + input.yearChiIndex, {
    code: 'LONG_TRI', name: 'Long Trì', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THUY',
  });
  add(10 - input.yearChiIndex, {
    code: 'PHUONG_CAC', name: 'Phượng Các', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THO',
  });

  // Cô Thần - Quả Tú
  const coThanMap = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2]; // Hợi Tý Sửu -> Dần(2), Dần Mão Thìn -> Tỵ(5)...
  const quaTuMap = [10, 10, 1, 1, 1, 4, 4, 4, 7, 7, 7, 10];
  add(coThanMap[input.yearChiIndex], {
    code: 'CO_THAN', name: 'Cô Thần', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THO',
  });
  add(quaTuMap[input.yearChiIndex], {
    code: 'QUA_TU', name: 'Quả Tú', category: 'PHU_TINH', group: 'PHU_TINH_KHAC', element: 'THO',
  });

  // 4. Vòng Thái Tuế (12 sao, đi thuận)
  THAI_TUE_RING.forEach((star, idx) => {
    add(input.yearChiIndex + idx, {
      ...star,
      category: 'PHU_TINH',
      group: 'THAI_TUE_RING',
    });
  });

  // 5. Vòng Bác Sĩ (12 sao, khởi Lộc Tồn, đi theo majorCycleDirection)
  BAC_SI_RING.forEach((star, idx) => {
    add(locTonPos + idx * input.majorCycleDirection, {
      ...star,
      category: 'PHU_TINH',
      group: 'BAC_SI_RING',
    });
  });

  // 6. Vòng Trường Sinh (12 sao, theo Cục & majorCycleDirection)
  const tsStart = getTruongSinhStart(input.cucValue);
  TRUONG_SINH_RING.forEach((star, idx) => {
    add(tsStart + idx * input.majorCycleDirection, {
      ...star,
      category: 'PHU_TINH',
      group: 'TRUONG_SINH_RING',
    });
  });

  return map;
}

/** Gắn Tứ Hóa (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ) vào các sao tương ứng trên lá số. */
export function applyTuHoaToStarMap(
  starMap: Map<number, StarPlacement[]>,
  yearCanIndex: number,
  school: TuHoaSchool = 'NAM_PHAI'
): void {
  const row = TU_HOA_TABLES[school][yearCanIndex];
  const entries: Array<[TuHoaType, string]> = [
    ['HOA_LOC', row.HOA_LOC],
    ['HOA_QUYEN', row.HOA_QUYEN],
    ['HOA_KHOA', row.HOA_KHOA],
    ['HOA_KY', row.HOA_KY],
  ];

  for (const [tuHoaType, starCode] of entries) {
    for (const stars of starMap.values()) {
      const target = stars.find((s) => s.code === starCode);
      if (target) {
        target.tuHoa = tuHoaType;
      }
    }
  }
}
