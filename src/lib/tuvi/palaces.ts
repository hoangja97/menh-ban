import {
  CUC_BY_ELEMENT,
  DIA_CHI,
  getCanPolarity,
  getChiPolarity,
  getNapAm,
  MENH_CHU_BY_CHI,
  mod,
  PALACE_ORDER,
  THAN_CHU_BY_YEAR_CHI,
  THIEN_CAN,
} from "./constants";
import { Element, Gender, PalaceData, Polarity } from "./types";

export interface PalaceFoundationResult {
  menhChi: number;
  thanChi: number;
  thanPalaceKey: PalaceData["palaceKey"];
  thanPalaceName: string;
  cucNumber: 2 | 3 | 4 | 5 | 6;
  cucName: string;
  cucElement: Element;
  daiVanDirection: "thuan" | "nghich";
  yinYangLabel: string;
  polarity: Polarity;
  amDuongThuanNghichLy: string;
  menhChu: string;
  thanChu: string;
  palaces: PalaceData[];
}

/**
 * Ngũ Hổ Độn: tìm Thiên Can của cung Dần từ Thiên Can năm sinh.
 * Giáp/Kỷ -> Bính Dần; Ất/Canh -> Mậu Dần; Bính/Tân -> Canh Dần;
 * Đinh/Nhâm -> Nhâm Dần; Mậu/Quý -> Giáp Dần.
 */
export function getDanPalaceCan(yearCanIndex: number): number {
  return mod((yearCanIndex % 5) * 2 + 2, 10);
}

/**
 * Thiên Can của một cung bất kỳ (chiIndex 0=Tý..11=Hợi) khởi từ cung Dần (2).
 */
export function getPalaceCan(yearCanIndex: number, chiIndex: number): number {
  const canDan = getDanPalaceCan(yearCanIndex);
  const offsetFromDan = mod(chiIndex - 2, 12);
  return mod(canDan + offsetFromDan, 10);
}

/**
 * Tính Cung Mệnh, Cung Thân, Ngũ Hành Cục, 12 Cung chức và tuổi Đại vận từng cung.
 * Nguồn quy tắc: Vân Đằng Thái Thứ Lang — Tử Vi Đẩu Số Tân Biên (Nam Phái).
 */
export function buildPalaceFoundation(
  lunarMonth: number,
  hourChiIndex: number,
  yearCanIndex: number,
  yearChiIndex: number,
  gender: Gender
): PalaceFoundationResult {
  // Khởi từ cung Dần (2) = tháng 1, đếm thuận tới tháng sinh, từ đó là giờ Tý:
  // - Cung Mệnh đếm nghịch tới giờ sinh
  // - Cung Thân đếm thuận tới giờ sinh
  const menhChi = mod(2 + (lunarMonth - 1) - hourChiIndex, 12);
  const thanChi = mod(2 + (lunarMonth - 1) + hourChiIndex, 12);

  // Can của cung Mệnh -> tra Nạp Âm -> xác định Cục
  const menhCan = getPalaceCan(yearCanIndex, menhChi);
  const cucNapAm = getNapAm(menhCan, menhChi);
  const cucInfo = CUC_BY_ELEMENT[cucNapAm.element];

  // Âm Dương Nam Nữ & chiều đi Đại vận
  const polarity = getCanPolarity(yearCanIndex);
  const isDuong = polarity === "duong";
  const yinYangLabel = `${isDuong ? "Dương" : "Âm"} ${gender === "male" ? "Nam" : "Nữ"}`;
  const isThuan = (isDuong && gender === "male") || (!isDuong && gender === "female");
  const daiVanDirection: "thuan" | "nghich" = isThuan ? "thuan" : "nghich";

  // Âm Dương thuận lý / nghịch lý dựa trên cực tính năm sinh so với cực tính cung Mệnh
  const menhPolarity = getChiPolarity(menhChi);
  const amDuongThuanNghichLy =
    polarity === menhPolarity
      ? "Âm Dương thuận lý (cực tính năm sinh đồng điệu với cung Mệnh)"
      : "Âm Dương nghịch lý (cực tính năm sinh khác cung Mệnh — thường cần nỗ lực thích nghi hơn)";

  // Dựng 12 cung sắp xếp theo chiIndex 0 (Tý) .. 11 (Hợi)
  const palaces: PalaceData[] = [];
  let thanPalaceKey: PalaceData["palaceKey"] = "menh";
  let thanPalaceName = "Mệnh";

  for (let chiIndex = 0; chiIndex < 12; chiIndex++) {
    const palaceOffset = mod(chiIndex - menhChi, 12);
    const palaceDef = PALACE_ORDER[palaceOffset];
    const canIndex = getPalaceCan(yearCanIndex, chiIndex);
    const isMenh = chiIndex === menhChi;
    const isThan = chiIndex === thanChi;

    if (isThan) {
      thanPalaceKey = palaceDef.key;
      thanPalaceName = palaceDef.name;
    }

    // Thứ tự bước Đại vận (0..11) từ cung Mệnh theo chiều thuận hoặc nghịch
    const daiVanStep = isThuan
      ? mod(chiIndex - menhChi, 12)
      : mod(menhChi - chiIndex, 12);
    const daiVanStartAge = cucInfo.number + daiVanStep * 10;
    const daiVanEndAge = daiVanStartAge + 9;

    palaces.push({
      chiIndex,
      chiName: DIA_CHI[chiIndex],
      canIndex,
      canName: THIEN_CAN[canIndex],
      canChi: `${THIEN_CAN[canIndex]} ${DIA_CHI[chiIndex]}`,
      palaceKey: palaceDef.key,
      palaceName: palaceDef.name,
      isMenh,
      isThan,
      daiVanStartAge,
      daiVanEndAge,
      mainStars: [],
      auxStars: [],
      tuanKhong: false,
      trietKhong: false,
    });
  }

  return {
    menhChi,
    thanChi,
    thanPalaceKey,
    thanPalaceName,
    cucNumber: cucInfo.number,
    cucName: cucInfo.name,
    cucElement: cucNapAm.element,
    daiVanDirection,
    yinYangLabel,
    polarity,
    amDuongThuanNghichLy,
    menhChu: MENH_CHU_BY_CHI[menhChi],
    thanChu: THAN_CHU_BY_YEAR_CHI[yearChiIndex],
    palaces,
  };
}
