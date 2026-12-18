import { normalizeBirthInput } from "../calendar/birthInput";
import { getDayCanChi, getHourCanChi, getMonthCanChi } from "../calendar/lunar";
import { placeAuxiliaryStars } from "./auxStars";
import {
  DIA_CHI,
  getElementRelation,
  getNapAm,
  mod,
  THIEN_CAN,
} from "./constants";
import { calculateAnnualCycle } from "./cycles";
import { placeMainStars } from "./mainStars";
import { buildPalaceFoundation } from "./palaces";
import { NAM_PHAI_RULE_META } from "./rulesRegistry";
import { BirthInput, TuHoaType, TuViChart } from "./types";

/**
 * Bộ máy tính toán lá số Tử Vi Đẩu Số Nam Phái (Deterministic Engine).
 * Mọi kết quả đều dựa trên quy tắc đã đặc tả và kiểm chứng, không sinh ngẫu nhiên.
 */
export function calculateTuViChart(rawInput: BirthInput): TuViChart {
  const normalized = normalizeBirthInput(rawInput);
  const effLunar = normalized.effectiveLunarDate;
  const hourChiIndex = normalized.hourChiIndex ?? 0;

  // 1. Can Chi Năm / Tháng / Ngày / Giờ & Nạp Âm Bản Mệnh
  const yearCanIndex = mod(effLunar.year + 6, 10);
  const yearChiIndex = mod(effLunar.year + 8, 12);
  const yearCanChi = `${THIEN_CAN[yearCanIndex]} ${DIA_CHI[yearChiIndex]}`;

  const monthCanChiObj = getMonthCanChi(effLunar.year, effLunar.month);
  const dayCanChiObj = getDayCanChi(effLunar.julianDayNumber);
  const hourCanChiObj = normalized.isComplete
    ? getHourCanChi(dayCanChiObj.canIndex, hourChiIndex)
    : null;

  const banMenhNapAm = getNapAm(yearCanIndex, yearChiIndex);

  // 2. Nền tảng 12 cung, Mệnh, Thân, Cục & Đại vận
  const foundation = buildPalaceFoundation(
    effLunar.month,
    hourChiIndex,
    yearCanIndex,
    yearChiIndex,
    normalized.input.gender
  );

  // 3. An 14 Chính tinh
  const mainStars = placeMainStars(effLunar.day, foundation.cucNumber);

  // 4. An Phụ tinh cốt lõi, Tứ Hóa, Tuần & Triệt
  const auxStars = placeAuxiliaryStars({
    yearCanIndex,
    yearChiIndex,
    lunarMonth: effLunar.month,
    lunarDay: effLunar.day,
    hourChiIndex,
    cucNumber: foundation.cucNumber,
    daiVanDirection: foundation.daiVanDirection,
    mainStarChiMap: mainStars.starChiMap,
  });

  // Gắn nhãn Tứ Hóa trực tiếp lên sao gốc để hiển thị trực quan trên lá số
  const tuHoaTagsByStarId: Record<string, TuHoaType[]> = {};
  const registerTag = (starId: string, tag: TuHoaType) => {
    if (!tuHoaTagsByStarId[starId]) tuHoaTagsByStarId[starId] = [];
    tuHoaTagsByStarId[starId].push(tag);
  };
  registerTag(auxStars.tuHoaMapping.loc.starId, "loc");
  registerTag(auxStars.tuHoaMapping.quyen.starId, "quyen");
  registerTag(auxStars.tuHoaMapping.khoa.starId, "khoa");
  registerTag(auxStars.tuHoaMapping.ky.starId, "ky");

  // 5. Gộp sao vào từng cung trong 12 cung
  const palaces = foundation.palaces.map((p) => {
    const chi = p.chiIndex;
    const pMain = mainStars.byChi[chi].map((s) => ({
      ...s,
      tuHoaTags: tuHoaTagsByStarId[s.id],
    }));
    const pAux = auxStars.byChi[chi].map((s) => ({
      ...s,
      tuHoaTags: tuHoaTagsByStarId[s.id],
    }));
    return {
      ...p,
      mainStars: pMain,
      auxStars: pAux,
      tuanKhong:
        chi === auxStars.tuanChiPair[0] || chi === auxStars.tuanChiPair[1],
      trietKhong:
        chi === auxStars.trietChiPair[0] || chi === auxStars.trietChiPair[1],
    };
  });

  // 6. Tính vận trình năm xem (mặc định năm hiện hành hoặc input.viewYear)
  const targetYear = normalized.input.viewYear ?? new Date().getFullYear();
  const annualCycle = calculateAnnualCycle({
    targetYear,
    birthLunarYear: effLunar.year,
    birthYearChi: yearChiIndex,
    gender: normalized.input.gender,
    daiVanDirection: foundation.daiVanDirection,
    palaces,
    starChiMap: auxStars.starChiMap,
  });

  const menhCucRelation = getElementRelation(
    banMenhNapAm.element,
    foundation.cucElement
  );

  return {
    input: normalized.input,
    displayName: normalized.displayName,
    solarDate: normalized.solarDate,
    lunarDate: normalized.lunarDate,
    effectiveLunarDate: effLunar,
    hourChiIndex: normalized.hourChiIndex,
    hourChiName: normalized.hourChiName,
    hourRangeLabel: normalized.hourRangeLabel,
    isComplete: normalized.isComplete,
    yearCanIndex,
    yearChiIndex,
    yearCanChi,
    monthCanChi: monthCanChiObj.label,
    dayCanChi: dayCanChiObj.label,
    hourCanChi: hourCanChiObj?.label ?? null,
    yinYangLabel: foundation.yinYangLabel,
    polarity: foundation.polarity,
    daiVanDirection: foundation.daiVanDirection,
    amDuongThuanNghichLy: foundation.amDuongThuanNghichLy,
    napAmName: banMenhNapAm.name,
    banMenhElement: banMenhNapAm.element,
    cucNumber: foundation.cucNumber,
    cucName: foundation.cucName,
    cucElement: foundation.cucElement,
    menhCucRelation,
    menhChi: foundation.menhChi,
    thanChi: foundation.thanChi,
    thanPalaceKey: foundation.thanPalaceKey,
    thanPalaceName: foundation.thanPalaceName,
    menhChu: foundation.menhChu,
    thanChu: foundation.thanChu,
    tuanChiPair: auxStars.tuanChiPair,
    trietChiPair: auxStars.trietChiPair,
    tuHoaByYear: {
      loc: auxStars.tuHoaMapping.loc.starName,
      quyen: auxStars.tuHoaMapping.quyen.starName,
      khoa: auxStars.tuHoaMapping.khoa.starName,
      ky: auxStars.tuHoaMapping.ky.starName,
    },
    palaces,
    annualCycle,
    warnings: normalized.warnings,
    ruleMeta: NAM_PHAI_RULE_META,
  };
}

/**
 * Tính lại riêng Vận trình cho một năm xem khác dựa trên lá số đã lập.
 */
export function recalculateChartAnnualCycle(
  chart: TuViChart,
  targetYear: number
) {
  const starChiMap: Record<string, number> = {};
  for (const p of chart.palaces) {
    for (const s of [...p.mainStars, ...p.auxStars]) {
      starChiMap[s.id] = p.chiIndex;
    }
  }
  return calculateAnnualCycle({
    targetYear,
    birthLunarYear: chart.effectiveLunarDate.year,
    birthYearChi: chart.yearChiIndex,
    gender: chart.input.gender,
    daiVanDirection: chart.daiVanDirection,
    palaces: chart.palaces,
    starChiMap,
  });
}
