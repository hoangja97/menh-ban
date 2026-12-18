import {
  calculateCanLuong,
  detectCachCuc,
  getChuMenh,
  getChuThan,
  getCucMenhRelation,
  getTrietChiIndices,
  getTuanChiIndices,
} from './advanced-rules';
import { calculateAnnualCycle } from './annual-cycles';
import { addOneSolarDay, evaluateBirthTime, LunarCalendarProvider } from './calendar';
import { DIA_CHI, THIEN_CAN, TWELVE_PALACES_CLOCKWISE } from './constants';
import {
  calculateCuc,
  calculateMenhAndThan,
  getMajorCycleDirection,
  getNapAm,
  getPalaceCanIndex,
  getYearCanIndex,
  getYearChiIndex,
  getYinYang,
  mod,
} from './core-calculator';
import { placeFourteenMajorStars } from './major-stars';
import { applyTuHoaToStarMap, placeMinorStars } from './minor-stars';
import { BirthInput, LunarDate, PalaceData, TuViChartResult, ValidationWarning } from './types';
import { vietnameseLunarCalendarProvider } from './vietnamese-calendar';

export function buildTuViChart(
  input: BirthInput,
  calendarProvider: LunarCalendarProvider = vietnameseLunarCalendarProvider
): TuViChartResult {
  const tz = input.timezoneOffsetHours ?? 7;
  const nightZiRule = input.nightZiRule ?? 'NEXT_DAY';
  const warnings: ValidationWarning[] = [];

  // 1. Đánh giá giờ sinh và ranh giới
  const timeEval = evaluateBirthTime(
    input.timeCertainty === 'UNKNOWN' ? undefined : input.hour,
    input.minute,
    nightZiRule
  );
  warnings.push(...timeEval.warnings);

  if (input.timeCertainty === 'UNKNOWN' || timeEval.hourChiIndex === null) {
    warnings.push({
      code: 'UNKNOWN_BIRTH_HOUR',
      severity: 'WARNING',
      message:
        'Thiếu giờ sinh: hệ thống không tự giả lập cung Mệnh/Thân và 12 cung. Hãy chọn tính năng so sánh các khung giờ ứng viên.',
    });
  } else if (input.timeCertainty === 'UNCERTAIN') {
    warnings.push({
      code: 'UNCERTAIN_BIRTH_HOUR',
      severity: 'WARNING',
      message:
        'Giờ sinh chưa chắc chắn: kết quả lá số chỉ mang tính tham khảo cho khung giờ đã chọn.',
    });
  }

  // 2. Xác định ngày Âm lịch
  let lunarDate: LunarDate;
  if (input.calendarType === 'SOLAR') {
    const adjusted = timeEval.shouldAdvanceSolarDay
      ? addOneSolarDay(input.year, input.month, input.day)
      : { year: input.year, month: input.month, day: input.day };
    lunarDate = calendarProvider.solarToLunar(adjusted.year, adjusted.month, adjusted.day, tz);
  } else {
    lunarDate = {
      year: input.year,
      month: input.month,
      day: input.day,
      isLeapMonth: Boolean(input.isLeapMonth),
    };
  }

  // Ghi chú minh bạch cho tháng nhuận Âm lịch
  let effectiveLunarMonth = lunarDate.month;
  if (lunarDate.isLeapMonth) {
    // Quy ước Nam Phái phổ thông: nửa đầu tháng nhuận (1..15) giữ tháng cũ, từ ngày 16 tính tháng sau
    if (lunarDate.day > 15) {
      effectiveLunarMonth = (lunarDate.month % 12) + 1;
    }
    warnings.push({
      code: 'LEAP_MONTH_RULE_NOTICE',
      severity: 'INFO',
      message:
        'Ngày sinh rơi vào tháng nhuận Âm lịch: đang áp dụng quy ước Nam Phái (ngày 1–15 tính tháng hiện tại, từ ngày 16 tính tháng kế tiếp).',
    });
  }

  // 3. Can Chi, Âm Dương, Bản Mệnh Nạp Âm
  const yearCanIndex = getYearCanIndex(lunarDate.year);
  const yearChiIndex = getYearChiIndex(lunarDate.year);
  const yinYang = getYinYang(yearCanIndex);
  const majorCycleDirection = getMajorCycleDirection(yinYang, input.gender);
  const napAm = getNapAm(yearCanIndex, yearChiIndex);

  const yinYangLabel = `${yinYang === 'YANG' ? 'Dương' : 'Âm'} ${
    input.gender === 'MALE' ? 'Nam' : 'Nữ'
  }`;

  const tuanChiIndices = getTuanChiIndices(yearCanIndex, yearChiIndex);
  const trietChiIndices = getTrietChiIndices(yearCanIndex);

  const baseMetadata = {
    engineVersion: '0.2.0',
    school: `Tử Vi Đẩu Số ${input.tuHoaSchool === 'TRUNG_CHAU' ? 'Trung Châu' : 'Nam Phái'} (Module 2)`,
    references: [
      'Vân Đằng Thái Thứ Lang — Tử Vi Đẩu Số Tân Biên',
      'Thuật toán quy đổi Âm Dương lịch Việt Nam (TS. Hồ Ngọc Đức, UTC+7)',
    ],
    implementedModules: [
      'CAN_CHI_NAM_SINH',
      'AM_DUONG_NAP_AM',
      'AN_MENH_THAN',
      'NGU_DAN_DON_VA_CUC',
      '14_CHINH_TINH',
      'DAI_VAN',
      'PHU_TINH_DAY_DU',
      'MIEU_VUONG_DAC_HAM',
      'TU_HOA_THEO_TRUONG_PHAI',
      'TIEU_VAN_VA_LUU_NIEN',
    ],
    pendingVerificationModules: [],
  };

  // Nếu thiếu giờ sinh -> chỉ trả về phần đã xác định chắc chắn (Năm sinh, Bản mệnh)
  if (timeEval.hourChiIndex === null) {
    return {
      metadata: baseMetadata,
      inputSummary: {
        displayName: input.displayName,
        gender: input.gender,
        calendarType: input.calendarType,
        timezoneOffsetHours: tz,
        timeCertainty: input.timeCertainty,
        nightZiRule,
      },
      lunarDate,
      hourChiIndex: null,
      hourChiName: null,
      yearCanIndex,
      yearCanName: THIEN_CAN[yearCanIndex],
      yearChiIndex,
      yearChiName: DIA_CHI[yearChiIndex],
      yinYang,
      yinYangLabel,
      majorCycleDirection,
      napAm,
      cuc: { value: 2, element: 'THUY', name: 'Chưa xác định (thiếu giờ sinh)' },
      menhChiIndex: null,
      thanChiIndex: null,
      thanCuPalaceName: null,
      chuMenh: null,
      chuThan: getChuThan(yearChiIndex),
      laiNhanChiIndex: null,
      laiNhanPalaceName: null,
      cucMenhRelation: null,
      canLuong: null,
      tuanChiIndices,
      trietChiIndices,
      cachCucList: [],
      palaces: [],
      warnings,
    };
  }

  // 4. An Mệnh, Thân, Cục, 14 Chính tinh & Đại vận
  const { menhChiIndex, thanChiIndex } = calculateMenhAndThan(
    effectiveLunarMonth,
    timeEval.hourChiIndex
  );
  const menhCanIndex = getPalaceCanIndex(yearCanIndex, menhChiIndex);
  const cuc = calculateCuc(menhCanIndex, menhChiIndex);
  const starMap = placeFourteenMajorStars(lunarDate.day, cuc.value);

  placeMinorStars(
    {
      yearCanIndex,
      yearChiIndex,
      lunarMonth: effectiveLunarMonth,
      hourChiIndex: timeEval.hourChiIndex,
      cucValue: cuc.value,
      majorCycleDirection,
    },
    starMap
  );
  applyTuHoaToStarMap(starMap, yearCanIndex, input.tuHoaSchool ?? 'NAM_PHAI');

  const palaces: PalaceData[] = [];
  for (let chiIndex = 0; chiIndex < 12; chiIndex++) {
    const canIndex = getPalaceCanIndex(yearCanIndex, chiIndex);
    const clockwiseOffsetFromMenh = mod(chiIndex - menhChiIndex, 12);
    const palaceInfo = TWELVE_PALACES_CLOCKWISE[clockwiseOffsetFromMenh];

    // Số bước Đại vận kể từ cung Mệnh theo chiều thuận (+1) hoặc nghịch (-1)
    const cycleStep =
      majorCycleDirection === 1
        ? clockwiseOffsetFromMenh
        : mod(menhChiIndex - chiIndex, 12);
    const majorCycleStartAge = cuc.value + cycleStep * 10;

    palaces.push({
      chiIndex,
      chiName: DIA_CHI[chiIndex],
      canIndex,
      canName: THIEN_CAN[canIndex],
      palaceKey: palaceInfo.key,
      palaceName: palaceInfo.name,
      isMenh: chiIndex === menhChiIndex,
      isThan: chiIndex === thanChiIndex,
      majorCycleStartAge,
      majorCycleEndAge: majorCycleStartAge + 9,
      hasTuan: tuanChiIndices.includes(chiIndex),
      hasTriet: trietChiIndices.includes(chiIndex),
      stars: starMap.get(chiIndex) ?? [],
    });
  }

  const thanPalace = palaces.find((p) => p.chiIndex === thanChiIndex);
  const thanCuPalaceName = thanPalace
    ? thanChiIndex === menhChiIndex
      ? 'Mệnh (Mệnh Thân đồng cung)'
      : thanPalace.palaceName
    : null;
  const chuMenh = getChuMenh(menhChiIndex);
  const chuThan = getChuThan(yearChiIndex);
  const cucMenhRelation = getCucMenhRelation(cuc.element, napAm.element);
  const canLuong = calculateCanLuong(
    yearCanIndex,
    yearChiIndex,
    effectiveLunarMonth,
    lunarDate.day,
    timeEval.hourChiIndex
  );
  const laiNhanPalace =
    palaces.find((p) => p.canIndex === yearCanIndex && p.chiIndex >= 2) ??
    palaces.find((p) => p.canIndex === yearCanIndex);
  const cachCucList = detectCachCuc(palaces, menhChiIndex);

  const annualCycle =
    input.targetYear !== undefined
      ? calculateAnnualCycle({
          lunarBirthYear: lunarDate.year,
          birthYearChiIndex: yearChiIndex,
          lunarBirthMonth: effectiveLunarMonth,
          hourChiIndex: timeEval.hourChiIndex,
          gender: input.gender,
          targetYear: input.targetYear,
          palaces,
          tuHoaSchool: input.tuHoaSchool,
        })
      : undefined;

  return {
    metadata: baseMetadata,
    inputSummary: {
      displayName: input.displayName,
      gender: input.gender,
      calendarType: input.calendarType,
      timezoneOffsetHours: tz,
      timeCertainty: input.timeCertainty,
      nightZiRule,
    },
    lunarDate,
    hourChiIndex: timeEval.hourChiIndex,
    hourChiName: DIA_CHI[timeEval.hourChiIndex],
    yearCanIndex,
    yearCanName: THIEN_CAN[yearCanIndex],
    yearChiIndex,
    yearChiName: DIA_CHI[yearChiIndex],
    yinYang,
    yinYangLabel,
    majorCycleDirection,
    napAm,
    cuc,
    menhChiIndex,
    thanChiIndex,
    thanCuPalaceName,
    chuMenh,
    chuThan,
    laiNhanChiIndex: laiNhanPalace?.chiIndex ?? null,
    laiNhanPalaceName: laiNhanPalace?.palaceName ?? null,
    cucMenhRelation,
    canLuong,
    tuanChiIndices,
    trietChiIndices,
    cachCucList,
    palaces,
    annualCycle,
    warnings,
  };
}
