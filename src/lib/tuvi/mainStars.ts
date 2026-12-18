import { mod } from "./constants";
import { Element, StarBrightness, StarPlacement } from "./types";

interface MainStarDef {
  id: string;
  name: string;
  element: Element;
  nature: "cat" | "hung" | "trung_tinh";
  /** Độ sáng theo Địa Chi 0=Tý .. 11=Hợi (Nam Phái — Vân Đằng Thái Thứ Lang) */
  brightnessByChi: readonly StarBrightness[];
}

const M: StarBrightness = "mieu";
const V: StarBrightness = "vuong";
const D: StarBrightness = "dac";
const B: StarBrightness = "binh";
const H: StarBrightness = "ham";

export const MAIN_STAR_DEFS: Record<string, MainStarDef> = {
  tu_vi: {
    id: "tu_vi",
    name: "Tử Vi",
    element: "tho",
    nature: "cat",
    brightnessByChi: [B, M, M, V, D, V, M, M, V, B, D, V],
  },
  thien_co: {
    id: "thien_co",
    name: "Thiên Cơ",
    element: "moc",
    nature: "cat",
    brightnessByChi: [M, H, V, M, M, B, M, H, V, M, M, B],
  },
  thai_duong: {
    id: "thai_duong",
    name: "Thái Dương",
    element: "hoa",
    nature: "cat",
    brightnessByChi: [H, H, V, M, V, V, M, D, B, H, H, H],
  },
  vu_khuc: {
    id: "vu_khuc",
    name: "Vũ Khúc",
    element: "kim",
    nature: "cat",
    brightnessByChi: [V, M, D, B, M, B, V, M, D, V, M, B],
  },
  thien_dong: {
    id: "thien_dong",
    name: "Thiên Đồng",
    element: "thuy",
    nature: "cat",
    brightnessByChi: [V, H, M, B, B, M, H, H, V, B, B, M],
  },
  liem_trinh: {
    id: "liem_trinh",
    name: "Liêm Trinh",
    element: "hoa",
    nature: "trung_tinh",
    brightnessByChi: [B, D, M, H, V, H, B, D, M, H, V, H],
  },
  thien_phu: {
    id: "thien_phu",
    name: "Thiên Phủ",
    element: "tho",
    nature: "cat",
    brightnessByChi: [M, M, M, B, V, D, V, D, M, B, M, D],
  },
  thai_am: {
    id: "thai_am",
    name: "Thái Âm",
    element: "thuy",
    nature: "cat",
    brightnessByChi: [M, M, H, H, H, H, H, B, D, V, M, M],
  },
  tham_lang: {
    id: "tham_lang",
    name: "Tham Lang",
    element: "thuy",
    nature: "trung_tinh",
    brightnessByChi: [V, M, B, H, M, H, V, M, B, H, M, H],
  },
  cu_mon: {
    id: "cu_mon",
    name: "Cự Môn",
    element: "thuy",
    nature: "trung_tinh",
    brightnessByChi: [V, H, M, M, H, H, V, H, M, M, H, V],
  },
  thien_tuong: {
    id: "thien_tuong",
    name: "Thiên Tướng",
    element: "thuy",
    nature: "cat",
    brightnessByChi: [M, D, M, H, D, D, M, D, M, H, D, D],
  },
  thien_luong: {
    id: "thien_luong",
    name: "Thiên Lương",
    element: "moc",
    nature: "cat",
    brightnessByChi: [M, V, M, V, M, H, M, V, D, H, M, H],
  },
  that_sat: {
    id: "that_sat",
    name: "Thất Sát",
    element: "kim",
    nature: "trung_tinh",
    brightnessByChi: [V, M, M, H, D, B, V, M, M, H, D, B],
  },
  pha_quan: {
    id: "pha_quan",
    name: "Phá Quân",
    element: "thuy",
    nature: "trung_tinh",
    brightnessByChi: [M, V, H, H, V, H, M, V, H, H, V, H],
  },
};

/**
 * Công thức tìm vị trí sao Tử Vi theo ngày sinh Âm lịch (1..30) và Ngũ Hành Cục (2..6).
 *
 * Quy tắc Nam Phái (Vân Đằng Thái Thứ Lang):
 * - Tìm X >= 0 nhỏ nhất sao cho (lunarDay + X) chia hết cho cuc.
 * - Thương Q = (lunarDay + X) / cuc.
 * - Từ Dần (2) đếm thuận tới Q: P = (2 + Q - 1) mod 12.
 * - Nếu X = 0 -> an tại P.
 * - Nếu X lẻ -> từ P đếm nghịch X cung.
 * - Nếu X chẵn (>0) -> từ P đếm thuận X cung.
 */
export function calculateTuViChi(
  lunarDay: number,
  cucNumber: 2 | 3 | 4 | 5 | 6
): number {
  const remainder = lunarDay % cucNumber;
  const x = remainder === 0 ? 0 : cucNumber - remainder;
  const q = (lunarDay + x) / cucNumber;
  const basePos = mod(2 + q - 1, 12);
  if (x === 0) return basePos;
  return x % 2 === 1 ? mod(basePos - x, 12) : mod(basePos + x, 12);
}

/**
 * Vị trí Thiên Phủ đối xứng với Tử Vi qua trục Dần (2) – Thân (8).
 */
export function calculateThienPhuChi(tuViChi: number): number {
  return mod(4 - tuViChi, 12);
}

function makeMainStar(id: keyof typeof MAIN_STAR_DEFS, chiIndex: number): StarPlacement {
  const def = MAIN_STAR_DEFS[id];
  return {
    id: def.id,
    name: def.name,
    group: "chinh_tinh",
    element: def.element,
    nature: def.nature,
    brightness: def.brightnessByChi[chiIndex],
    ruleId: "nam-phai.14-chinh-tinh",
  };
}

/**
 * An đủ 14 Chính tinh (6 sao vòng Tử Vi đi nghịch + 8 sao vòng Thiên Phủ đi thuận).
 * Trả về map chiIndex -> danh sách Chính tinh tại cung đó.
 */
export function placeMainStars(
  lunarDay: number,
  cucNumber: 2 | 3 | 4 | 5 | 6
): { byChi: Record<number, StarPlacement[]>; starChiMap: Record<string, number> } {
  const byChi: Record<number, StarPlacement[]> = {};
  for (let i = 0; i < 12; i++) byChi[i] = [];

  const starChiMap: Record<string, number> = {};
  const add = (id: keyof typeof MAIN_STAR_DEFS, chi: number) => {
    const pos = mod(chi, 12);
    byChi[pos].push(makeMainStar(id, pos));
    starChiMap[id] = pos;
  };

  const tuViChi = calculateTuViChi(lunarDay, cucNumber);
  // 6 sao vòng Tử Vi (đi nghịch)
  add("tu_vi", tuViChi);
  add("thien_co", tuViChi - 1);
  add("thai_duong", tuViChi - 3);
  add("vu_khuc", tuViChi - 4);
  add("thien_dong", tuViChi - 5);
  add("liem_trinh", tuViChi - 8);

  const thienPhuChi = calculateThienPhuChi(tuViChi);
  // 8 sao vòng Thiên Phủ (đi thuận)
  add("thien_phu", thienPhuChi);
  add("thai_am", thienPhuChi + 1);
  add("tham_lang", thienPhuChi + 2);
  add("cu_mon", thienPhuChi + 3);
  add("thien_tuong", thienPhuChi + 4);
  add("thien_luong", thienPhuChi + 5);
  add("that_sat", thienPhuChi + 6);
  add("pha_quan", thienPhuChi + 10);

  return { byChi, starChiMap };
}
