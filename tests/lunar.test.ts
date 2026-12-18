import { describe, expect, it } from "vitest";
import {
  convertLunar2Solar,
  convertSolar2Lunar,
  getDayCanChi,
  getLeapMonthOfLunarYear,
  jdFromDate,
} from "@/lib/calendar/lunar";

describe("Thuật toán Âm lịch thiên văn Việt Nam (UTC+7)", () => {
  it("chuyển đổi chính xác các ngày Tết Nguyên Đán đã kiểm chứng", () => {
    const tet1984 = convertSolar2Lunar(2, 2, 1984, 7);
    expect(tet1984).toMatchObject({ day: 1, month: 1, year: 1984, isLeapMonth: false });

    const tet2000 = convertSolar2Lunar(5, 2, 2000, 7);
    expect(tet2000).toMatchObject({ day: 1, month: 1, year: 2000, isLeapMonth: false });

    const tet2023 = convertSolar2Lunar(22, 1, 2023, 7);
    expect(tet2023).toMatchObject({ day: 1, month: 1, year: 2023, isLeapMonth: false });

    const tet2024 = convertSolar2Lunar(10, 2, 2024, 7);
    expect(tet2024).toMatchObject({ day: 1, month: 1, year: 2024, isLeapMonth: false });

    const tet2025 = convertSolar2Lunar(29, 1, 2025, 7);
    expect(tet2025).toMatchObject({ day: 1, month: 1, year: 2025, isLeapMonth: false });
  });

  it("xác định đúng tháng nhuận của các năm nhuận Âm lịch Việt Nam", () => {
    expect(getLeapMonthOfLunarYear(1990, 7)).toBe(5);
    expect(getLeapMonthOfLunarYear(2001, 7)).toBe(4);
    expect(getLeapMonthOfLunarYear(2012, 7)).toBe(4);
    expect(getLeapMonthOfLunarYear(2020, 7)).toBe(4);
    expect(getLeapMonthOfLunarYear(2023, 7)).toBe(2);
    expect(getLeapMonthOfLunarYear(2025, 7)).toBe(6);
    expect(getLeapMonthOfLunarYear(2024, 7)).toBeNull();
  });

  it("chuyển đổi khứ hồi Dương <-> Âm chính xác kể cả tháng nhuận", () => {
    // 23/06/1990 dương lịch = 01/05 nhuận năm Canh Ngọ 1990
    const leap1990 = convertSolar2Lunar(23, 6, 1990, 7);
    expect(leap1990).toMatchObject({ day: 1, month: 5, year: 1990, isLeapMonth: true });
    const back1990 = convertLunar2Solar(1, 5, 1990, true, 7);
    expect(back1990).toEqual({ day: 23, month: 6, year: 1990 });

    // 22/03/2023 dương lịch = 01/02 nhuận năm Quý Mão 2023
    const leap2023 = convertSolar2Lunar(22, 3, 2023, 7);
    expect(leap2023).toMatchObject({ day: 1, month: 2, year: 2023, isLeapMonth: true });
    const back2023 = convertLunar2Solar(1, 2, 2023, true, 7);
    expect(back2023).toEqual({ day: 22, month: 3, year: 2023 });
  });

  it("báo lỗi rõ ràng khi nhập tháng nhuận không tồn tại", () => {
    expect(() => convertLunar2Solar(15, 4, 2024, true, 7)).toThrow(/không phải là năm nhuận/i);
    expect(() => convertLunar2Solar(15, 3, 2023, true, 7)).toThrow(/tháng 2/i);
  });

  it("tính đúng Can Chi ngày 01/01/2000 (Mậu Ngọ)", () => {
    const jdn = jdFromDate(1, 1, 2000);
    expect(jdn).toBe(2451545);
    expect(getDayCanChi(jdn).label).toBe("Mậu Ngọ");
  });
});
