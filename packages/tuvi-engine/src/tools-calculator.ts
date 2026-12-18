import { DIA_CHI, THIEN_CAN } from './constants';
import {
  getNapAm,
  getYearCanIndex,
  getYearChiIndex,
  mod,
} from './core-calculator';
import { FiveElement } from './types';
import { convertSolarToLunar, jdFromDate } from './vietnamese-calendar';

export type DayPurpose =
  | 'LICH_NGAY_TOT'
  | 'XUAT_HANH'
  | 'CUOI_HOI'
  | 'MUA_NHA'
  | 'KHAI_TRUONG'
  | 'KHOI_CONG'
  | 'NHAP_TRACH'
  | 'KY_HOP_DONG'
  | 'MUA_TAI_SAN';

export interface AuspiciousDayResult {
  solarDate: string;
  lunarDate: string;
  dayCanChi: string;
  monthCanChi: string;
  yearCanChi: string;
  trucName: string;
  hoangDao: boolean;
  rating: 'Rất tốt' | 'Khá tốt' | 'Bình hòa' | 'Cần cân nhắc';
  goodHours: string[];
  conflictAge: string;
  summary: string;
  shouldDo: string[];
  shouldAvoid: string[];
}

const TRUC_NAMES = [
  'Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp',
  'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế',
] as const;

const HOANG_DAO_DAYS_BY_MONTH: ReadonlyArray<number[]> = [
  [0, 1, 4, 5, 7, 10], // Tháng 1, 7 -> Tý, Sửu, Thìn, Tỵ, Mùi, Tuất
  [2, 3, 6, 7, 9, 0],  // Tháng 2, 8 -> Dần, Mão, Ngọ, Mùi, Dậu, Tý
  [4, 5, 8, 9, 11, 2], // Tháng 3, 9
  [6, 7, 10, 11, 1, 4],// Tháng 4, 10
  [8, 9, 0, 1, 3, 6],  // Tháng 5, 11
  [10, 11, 2, 3, 5, 8],// Tháng 6, 12
];

const PURPOSE_GOOD_TRUC: Record<DayPurpose, string[]> = {
  LICH_NGAY_TOT: ['Thành', 'Khai', 'Mãn', 'Định', 'Trừ', 'Bình'],
  XUAT_HANH: ['Khai', 'Thành', 'Bình', 'Mãn'],
  CUOI_HOI: ['Thành', 'Định', 'Mãn', 'Khai'],
  MUA_NHA: ['Thành', 'Khai', 'Định', 'Mãn'],
  KHAI_TRUONG: ['Khai', 'Thành', 'Mãn', 'Định'],
  KHOI_CONG: ['Định', 'Thành', 'Khai', 'Kiến'],
  NHAP_TRACH: ['Thành', 'Khai', 'Mãn', 'Định'],
  KY_HOP_DONG: ['Thành', 'Định', 'Khai', 'Chấp'],
  MUA_TAI_SAN: ['Mãn', 'Thành', 'Khai', 'Thu'],
};

const PURPOSE_TITLES: Record<DayPurpose, string> = {
  LICH_NGAY_TOT: 'tổng quan công việc trong ngày',
  XUAT_HANH: 'xuất hành, đi xa',
  CUOI_HOI: 'cưới hỏi, đính hôn',
  MUA_NHA: 'mua nhà, giao dịch bất động sản',
  KHAI_TRUONG: 'khai trương, mở bán',
  KHOI_CONG: 'khởi công, động thổ',
  NHAP_TRACH: 'nhập trạch, dọn về nhà mới',
  KY_HOP_DONG: 'ký kết hợp đồng, thỏa thuận',
  MUA_TAI_SAN: 'mua sắm tài sản giá trị lớn',
};

export function analyzeAuspiciousDay(
  year: number,
  month: number,
  day: number,
  purpose: DayPurpose
): AuspiciousDayResult {
  const lunar = convertSolarToLunar(year, month, day, 7);
  const jdn = jdFromDate(day, month, year);
  const dayCanIdx = mod(jdn + 9, 10);
  const dayChiIdx = mod(jdn + 1, 12);

  const yearCanIdx = getYearCanIndex(lunar.year);
  const yearChiIdx = getYearChiIndex(lunar.year);
  const monthChiIdx = mod(lunar.month + 1, 12); // Tháng 1 = Dần (2)
  const monthCanIdx = mod((yearCanIdx % 5) * 2 + 2 + (lunar.month - 1), 10);

  // 12 Trực: khởi Kiến tại Chi ngày trùng Chi tháng
  const trucIdx = mod(dayChiIdx - monthChiIdx, 12);
  const trucName = TRUC_NAMES[trucIdx];

  const hoangDaoList = HOANG_DAO_DAYS_BY_MONTH[mod(lunar.month - 1, 6)];
  const hoangDao = hoangDaoList.includes(dayChiIdx);

  // 6 Giờ Hoàng Đạo trong ngày
  const goodHourStart = [0, 2, 4, 6, 8, 10][mod(dayChiIdx, 6)];
  const goodHours = [0, 1, 3, 4, 6, 9].map((offset) => {
    const hChi = mod(goodHourStart + offset, 12);
    const startH = mod(hChi * 2 - 1, 24);
    const endH = mod(startH + 2, 24);
    return `Giờ ${DIA_CHI[hChi]} (${String(startH).padStart(2, '0')}h–${String(endH).padStart(2, '0')}h)`;
  });

  const conflictChi = DIA_CHI[mod(dayChiIdx + 6, 12)];
  const goodForPurpose = PURPOSE_GOOD_TRUC[purpose].includes(trucName);

  let rating: AuspiciousDayResult['rating'] = 'Bình hòa';
  if (hoangDao && goodForPurpose) rating = 'Rất tốt';
  else if (hoangDao || goodForPurpose) rating = 'Khá tốt';
  else if (trucName === 'Phá' || trucName === 'Bế') rating = 'Cần cân nhắc';

  return {
    solarDate: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
    lunarDate: `${String(lunar.day).padStart(2, '0')}/${String(lunar.month).padStart(2, '0')}/${lunar.year}${lunar.isLeapMonth ? ' (Nhuận)' : ''}`,
    dayCanChi: `${THIEN_CAN[dayCanIdx]} ${DIA_CHI[dayChiIdx]}`,
    monthCanChi: `${THIEN_CAN[monthCanIdx]} ${DIA_CHI[monthChiIdx]}`,
    yearCanChi: `${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}`,
    trucName,
    hoangDao,
    rating,
    goodHours,
    conflictAge: `Tuổi ${conflictChi}`,
    summary: `Ngày ${THIEN_CAN[dayCanIdx]} ${DIA_CHI[dayChiIdx]} (Trực ${trucName}, ${
      hoangDao ? 'Ngày Hoàng Đạo' : 'Ngày Hắc Đạo'
    }) được đánh giá "${rating}" cho việc ${PURPOSE_TITLES[purpose]}.`,
    shouldDo: [
      `Ưu tiên thực hiện công việc vào các khung giờ Hoàng Đạo: ${goodHours.slice(0, 3).join(', ')}.`,
      goodForPurpose
        ? `Trực ${trucName} rất hợp cho việc ${PURPOSE_TITLES[purpose]}.`
        : 'Nên chuẩn bị kỹ hồ sơ, thủ tục trước khi tiến hành.',
    ],
    shouldAvoid: [
      `Người tuổi ${conflictChi} nên thận trọng hoặc chọn giờ đẹp để giảm xung khắc.`,
      trucName === 'Phá' ? 'Trực Phá dễ có biến động, tránh việc trọng đại nếu không gấp.' : 'Tránh quyết định vội vàng vào giờ Hắc Đạo.',
    ],
  };
}

const ELEMENT_SINH: Record<FiveElement, FiveElement> = {
  KIM: 'THUY',
  THUY: 'MOC',
  MOC: 'HOA',
  HOA: 'THO',
  THO: 'KIM',
};

const ELEMENT_KHAC: Record<FiveElement, FiveElement> = {
  KIM: 'MOC',
  MOC: 'THO',
  THO: 'THUY',
  THUY: 'HOA',
  HOA: 'KIM',
};

export function checkCoupleCompatibility(year1: number, year2: number) {
  const can1 = getYearCanIndex(year1);
  const chi1 = getYearChiIndex(year1);
  const can2 = getYearCanIndex(year2);
  const chi2 = getYearChiIndex(year2);
  const napAm1 = getNapAm(can1, chi1);
  const napAm2 = getNapAm(can2, chi2);

  let score = 68;
  const details: string[] = [];

  // Địa Chi
  const diff = mod(chi2 - chi1, 12);
  if (diff === 4 || diff === 8) {
    score += 14;
    details.push(`Địa Chi ${DIA_CHI[chi1]} – ${DIA_CHI[chi2]} thuộc Tam Hợp (rất tốt, dễ đồng điệu).`);
  } else if (mod(chi1 + chi2, 12) === 1) {
    score += 12;
    details.push(`Địa Chi ${DIA_CHI[chi1]} – ${DIA_CHI[chi2]} thuộc Lục Hợp (hỗ trợ bền chặt).`);
  } else if (diff === 6) {
    score -= 12;
    details.push(`Địa Chi ${DIA_CHI[chi1]} – ${DIA_CHI[chi2]} thuộc Lục Xung (cần nhường nhịn khi bất đồng).`);
  } else {
    details.push(`Địa Chi ${DIA_CHI[chi1]} – ${DIA_CHI[chi2]} ở mức bình hòa.`);
  }

  // Ngũ Hành Nạp Âm
  if (napAm1.element === napAm2.element) {
    score += 8;
    details.push(`Ngũ hành Nạp Âm bình hòa (${napAm1.name} & ${napAm2.name}).`);
  } else if (
    ELEMENT_SINH[napAm1.element] === napAm2.element ||
    ELEMENT_SINH[napAm2.element] === napAm1.element
  ) {
    score += 14;
    details.push(`Ngũ hành Nạp Âm tương sinh (${napAm1.name} – ${napAm2.name}), bổ trợ lẫn nhau.`);
  } else if (
    ELEMENT_KHAC[napAm1.element] === napAm2.element ||
    ELEMENT_KHAC[napAm2.element] === napAm1.element
  ) {
    score -= 10;
    details.push(`Ngũ hành Nạp Âm có phần tương khắc (${napAm1.name} – ${napAm2.name}), cần tôn trọng khác biệt.`);
  } else {
    details.push(`Ngũ hành Nạp Âm (${napAm1.name} – ${napAm2.name}) trung tính.`);
  }

  score = Math.max(35, Math.min(98, score));
  const rating = score >= 80 ? 'Rất hợp' : score >= 65 ? 'Khá hợp' : 'Cần dung hòa';

  return {
    person1: `${year1} (${THIEN_CAN[can1]} ${DIA_CHI[chi1]} · ${napAm1.name})`,
    person2: `${year2} (${THIEN_CAN[can2]} ${DIA_CHI[chi2]} · ${napAm2.name})`,
    score,
    rating,
    details,
  };
}

const HOANG_OC_NAMES = [
  'Nhất Cát (Tốt)',
  'Nhì Nghi (Tốt)',
  'Tam Địa Sát (Xấu)',
  'Tứ Tấn Tài (Tốt)',
  'Ngũ Thọ Tử (Xấu)',
  'Lục Hoang Ốc (Xấu)',
] as const;

export function checkHouseBuildingAge(birthYear: number, targetYear: number) {
  const nominalAge = targetYear - birthYear + 1;

  // 1. Kim Lâu: dư 1 (Thân), 3 (Thê), 6 (Tử), 8 (Súc)
  const kimLauRem = mod(nominalAge, 9);
  const kimLauMap: Record<number, string> = {
    1: 'Phạm Kim Lâu Thân',
    3: 'Phạm Kim Lâu Thê',
    6: 'Phạm Kim Lâu Tử',
    8: 'Phạm Kim Lâu Súc',
  };
  const kimLauStatus = kimLauMap[kimLauRem] ?? 'Không phạm Kim Lâu';

  // 2. Hoang Ốc: khởi tuổi chẵn chục tại cung tương ứng + số lẻ
  const tens = Math.floor(nominalAge / 10);
  const ones = nominalAge % 10;
  const hoangOcIdx = mod(tens - 1 + ones, 6);
  const hoangOcName = HOANG_OC_NAMES[hoangOcIdx];
  const isHoangOcBad = [2, 4, 5].includes(hoangOcIdx);

  // 3. Tam Tai theo tam hợp Chi năm sinh
  const birthChi = getYearChiIndex(birthYear);
  const targetChi = getYearChiIndex(targetYear);
  const mod4 = birthChi % 4;
  let tamTaiChis: number[];
  if (mod4 === 0) tamTaiChis = [2, 3, 4];       // Thân Tý Thìn -> Dần Mão Thìn
  else if (mod4 === 2) tamTaiChis = [8, 9, 10]; // Dần Ngọ Tuất -> Thân Dậu Tuất
  else if (mod4 === 1) tamTaiChis = [11, 0, 1]; // Tỵ Dậu Sửu -> Hợi Tý Sửu
  else tamTaiChis = [5, 6, 7];                  // Hợi Mão Mùi -> Tỵ Ngọ Mùi

  const isTamTai = tamTaiChis.includes(targetChi);

  const issuesCount =
    (kimLauMap[kimLauRem] ? 1 : 0) + (isHoangOcBad ? 1 : 0) + (isTamTai ? 1 : 0);
  const verdict =
    issuesCount === 0
      ? 'Rất đẹp để làm nhà / động thổ'
      : issuesCount === 1
      ? 'Có thể cân nhắc (hoặc mượn tuổi)'
      : 'Không nên tự đứng tuổi, nên mượn tuổi đẹp';

  return {
    birthYearCanChi: `${THIEN_CAN[getYearCanIndex(birthYear)]} ${DIA_CHI[birthChi]}`,
    targetYearCanChi: `${THIEN_CAN[getYearCanIndex(targetYear)]} ${DIA_CHI[targetChi]}`,
    nominalAge,
    kimLauStatus,
    hoangOcName,
    tamTaiStatus: isTamTai ? 'Phạm Tam Tai' : 'Không phạm Tam Tai',
    verdict,
  };
}
