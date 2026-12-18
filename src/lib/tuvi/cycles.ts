import {
  getThienMaChi,
  LOC_TON_BY_CAN,
  STAR_ID_TO_NAME,
  TU_HOA_BY_CAN,
} from "./auxStars";
import { DIA_CHI, mod, THIEN_CAN } from "./constants";
import {
  AnnualCycleData,
  DaiVanCycle,
  Gender,
  LuuNienCycle,
  PalaceData,
  StarPlacement,
  TieuVanCycle,
} from "./types";

/**
 * Cung khởi Tiểu vận (Tiểu hạn tuổi 1) theo Tam hợp Chi năm sinh (Nam Phái):
 * - Dần, Ngọ, Tuất -> Thìn (4)
 * - Thân, Tý, Thìn -> Tuất (10)
 * - Tỵ, Dậu, Sửu -> Mùi (7)
 * - Hợi, Mão, Mùi -> Sửu (1)
 */
export function getTieuVanStartChi(birthYearChi: number): number {
  const group = mod(birthYearChi, 4);
  // 0: Thân-Tý-Thìn -> Tuất(10)
  // 1: Tỵ-Dậu-Sửu -> Mùi(7)
  // 2: Dần-Ngọ-Tuất -> Thìn(4)
  // 3: Hợi-Mão-Mùi -> Sửu(1)
  return [10, 7, 4, 1][group];
}

/**
 * Tính toán tách biệt rõ ràng 3 lớp vận trình cho một năm bất kỳ:
 * 1. Đại vận (10 năm) — theo Cung chức & chiều Âm Dương Nam Nữ, tính theo tuổi mụ.
 * 2. Tiểu vận / Tiểu hạn (1 năm) — khởi theo Tam hợp Chi năm sinh; Nam đi Thuận, Nữ đi Nghịch.
 * 3. Lưu niên (Năm xem) — cung Lưu Niên Thái Tuế tại Chi năm xem + các sao Lưu theo Can Chi năm xem.
 */
export function calculateAnnualCycle(params: {
  targetYear: number;
  birthLunarYear: number;
  birthYearChi: number;
  gender: Gender;
  daiVanDirection: "thuan" | "nghich";
  palaces: PalaceData[];
  starChiMap: Record<string, number>;
}): AnnualCycleData {
  const {
    targetYear,
    birthLunarYear,
    birthYearChi,
    gender,
    daiVanDirection,
    palaces,
    starChiMap,
  } = params;

  const targetYearCanIndex = mod(targetYear + 6, 10);
  const targetYearChiIndex = mod(targetYear + 8, 12);
  const targetYearCanChi = `${THIEN_CAN[targetYearCanIndex]} ${DIA_CHI[targetYearChiIndex]}`;
  // Tuổi mụ (tuổi Âm lịch truyền thống trong Tử Vi Đẩu Số)
  const lunarAge = targetYear - birthLunarYear + 1;

  // 1. ĐẠI VẬN (10 năm)
  let daiVan: DaiVanCycle | null = null;
  const activeDaiVanPalace = palaces.find(
    (p) => lunarAge >= p.daiVanStartAge && lunarAge <= p.daiVanEndAge
  );
  if (activeDaiVanPalace) {
    daiVan = {
      palaceChi: activeDaiVanPalace.chiIndex,
      palaceKey: activeDaiVanPalace.palaceKey,
      palaceName: activeDaiVanPalace.palaceName,
      canChi: activeDaiVanPalace.canChi,
      startAge: activeDaiVanPalace.daiVanStartAge,
      endAge: activeDaiVanPalace.daiVanEndAge,
      direction: daiVanDirection,
      ruleNote: `Đại vận 10 năm tính theo tuổi mụ (${lunarAge} tuổi), rơi vào giai đoạn ${activeDaiVanPalace.daiVanStartAge}–${activeDaiVanPalace.daiVanEndAge} tuổi tại cung ${activeDaiVanPalace.palaceName} (${activeDaiVanPalace.canChi}).`,
    };
  }

  // 2. TIỂU VẬN / TIỂU HẠN (1 năm — Nam thuận, Nữ nghịch)
  const tieuVanStart = getTieuVanStartChi(birthYearChi);
  const tieuVanDirNum = gender === "male" ? 1 : -1;
  const tieuVanDirection: "thuan" | "nghich" = gender === "male" ? "thuan" : "nghich";
  // Số bước dịch từ năm sinh tới năm xem (chi năm xem so với chi năm sinh)
  const ageOffset = lunarAge - 1;
  const tieuVanChi = mod(tieuVanStart + tieuVanDirNum * ageOffset, 12);
  const tieuVanPalace = palaces[tieuVanChi];

  const tieuVan: TieuVanCycle = {
    palaceChi: tieuVanChi,
    palaceKey: tieuVanPalace.palaceKey,
    palaceName: tieuVanPalace.palaceName,
    chiName: DIA_CHI[tieuVanChi],
    direction: tieuVanDirection,
    ruleNote: `Tiểu vận (Tiểu hạn) khởi tuổi 1 tại cung ${DIA_CHI[tieuVanStart]}, ${
      gender === "male" ? "Nam đi thuận" : "Nữ đi nghịch"
    }; năm ${targetYear} (${lunarAge} tuổi mụ) đóng tại cung ${DIA_CHI[tieuVanChi]} (cung ${tieuVanPalace.palaceName} gốc).`,
  };

  // 3. LƯU NIÊN (Cung Lưu Niên Thái Tuế tại Chi năm xem + Các sao Lưu)
  const luuNienChi = targetYearChiIndex;
  const luuNienPalace = palaces[luuNienChi];
  const transitStarsByChi: Record<number, StarPlacement[]> = {};
  for (let i = 0; i < 12; i++) transitStarsByChi[i] = [];

  const addTransit = (
    chi: number,
    id: string,
    name: string,
    element: StarPlacement["element"],
    nature: StarPlacement["nature"]
  ) => {
    const pos = mod(chi, 12);
    transitStarsByChi[pos].push({
      id,
      name,
      group: "luu_nien",
      element,
      nature,
      brightness: "khong_xet",
      ruleId: "nam-phai.sao-luu",
    });
  };

  // Các sao Lưu theo Chi năm xem
  addTransit(targetYearChiIndex, "luu_thai_tue", "L. Thái Tuế", "hoa", "trung_tinh");
  addTransit(targetYearChiIndex + 2, "luu_tang_mon", "L. Tang Môn", "moc", "hung");
  addTransit(targetYearChiIndex + 8, "luu_bach_ho", "L. Bạch Hổ", "kim", "hung");
  addTransit(6 - targetYearChiIndex, "luu_thien_khoc", "L. Thiên Khốc", "kim", "hung");
  addTransit(6 + targetYearChiIndex, "luu_thien_hu", "L. Thiên Hư", "thuy", "hung");
  addTransit(getThienMaChi(targetYearChiIndex), "luu_thien_ma", "L. Thiên Mã", "hoa", "cat");

  // Các sao Lưu theo Can năm xem
  const luuLocTon = LOC_TON_BY_CAN[targetYearCanIndex];
  addTransit(luuLocTon, "luu_loc_ton", "L. Lộc Tồn", "tho", "cat");
  addTransit(luuLocTon + 1, "luu_kinh_duong", "L. Kình Dương", "kim", "hung");
  addTransit(luuLocTon - 1, "luu_da_la", "L. Đà La", "kim", "hung");

  // Lưu Tứ Hóa theo Thiên Can năm xem
  const luuTuHoaDef = TU_HOA_BY_CAN[targetYearCanIndex];
  const placeLuuHoa = (
    targetStarId: string,
    id: string,
    name: string,
    element: StarPlacement["element"],
    nature: StarPlacement["nature"]
  ) => {
    const pos = starChiMap[targetStarId];
    if (pos !== undefined) {
      addTransit(pos, id, name, element, nature);
    }
  };
  placeLuuHoa(luuTuHoaDef.loc, "luu_hoa_loc", "L. Hóa Lộc", "moc", "cat");
  placeLuuHoa(luuTuHoaDef.quyen, "luu_hoa_quyen", "L. Hóa Quyền", "moc", "cat");
  placeLuuHoa(luuTuHoaDef.khoa, "luu_hoa_khoa", "L. Hóa Khoa", "thuy", "cat");
  placeLuuHoa(luuTuHoaDef.ky, "luu_hoa_ky", "L. Hóa Kỵ", "thuy", "hung");

  const luuNien: LuuNienCycle = {
    palaceChi: luuNienChi,
    palaceKey: luuNienPalace.palaceKey,
    palaceName: luuNienPalace.palaceName,
    chiName: DIA_CHI[luuNienChi],
    transitStarsByChi,
    tuHoa: {
      loc: STAR_ID_TO_NAME[luuTuHoaDef.loc] ?? luuTuHoaDef.loc,
      quyen: STAR_ID_TO_NAME[luuTuHoaDef.quyen] ?? luuTuHoaDef.quyen,
      khoa: STAR_ID_TO_NAME[luuTuHoaDef.khoa] ?? luuTuHoaDef.khoa,
      ky: STAR_ID_TO_NAME[luuTuHoaDef.ky] ?? luuTuHoaDef.ky,
    },
    ruleNote: `Lưu niên năm ${targetYear} (${targetYearCanChi}) an cung Lưu Niên Thái Tuế tại cung ${DIA_CHI[luuNienChi]} (cung ${luuNienPalace.palaceName} gốc), hoàn toàn tách biệt với cung Tiểu vận (${DIA_CHI[tieuVanChi]}).`,
  };

  return {
    targetYear,
    targetYearCanIndex,
    targetYearChiIndex,
    targetYearCanChi,
    lunarAge,
    daiVan,
    tieuVan,
    luuNien,
  };
}
