import { describe, expect, it } from "vitest";
import { calculateTuViChart, recalculateChartAnnualCycle } from "@/lib/tuvi/engine";

describe("Phân tách Đại vận, Tiểu vận và Lưu niên", () => {
  it("tính tách biệt Đại vận, Tiểu vận (Nam thuận / Nữ nghịch) và Lưu niên Thái Tuế", () => {
    // Nam sinh 1990 (Canh Ngọ - Dương Nam), xem năm 2026 (Bính Ngọ, 37 tuổi mụ)
    const maleChart = calculateTuViChart({
      gender: "male",
      calendarType: "lunar",
      year: 1990,
      month: 4,
      day: 15,
      hour: 9,
      hourStatus: "exact",
      timezoneOffset: 7,
      viewYear: 2026,
    });

    const cycle2026 = maleChart.annualCycle;
    expect(cycle2026.targetYear).toBe(2026);
    expect(cycle2026.targetYearCanChi).toBe("Bính Ngọ");
    expect(cycle2026.lunarAge).toBe(37);

    // 1. Lưu niên Thái Tuế năm Bính Ngọ luôn tại cung Ngọ (6)
    expect(cycle2026.luuNien.palaceChi).toBe(6);
    expect(cycle2026.luuNien.chiName).toBe("Ngọ");

    // 2. Tiểu vận năm Canh Ngọ (Dần-Ngọ-Tuất) khởi tuổi 1 tại Thìn (4), Nam đi thuận:
    // tuổi 37 -> offset 36 % 12 = 0 -> đóng tại Thìn (4), KHÁC cung Lưu niên Ngọ (6)!
    expect(cycle2026.tieuVan.palaceChi).toBe(4);
    expect(cycle2026.tieuVan.direction).toBe("thuan");
    expect(cycle2026.tieuVan.palaceChi).not.toBe(cycle2026.luuNien.palaceChi);

    // 3. Đại vận 10 năm chứa tuổi 37
    expect(cycle2026.daiVan).not.toBeNull();
    expect(cycle2026.daiVan!.startAge).toBeLessThanOrEqual(37);
    expect(cycle2026.daiVan!.endAge).toBeGreaterThanOrEqual(37);

    // Xem năm 2027 (Đinh Mùi, 38 tuổi mụ) -> Tiểu vận Nam tiến từ Thìn(4) sang Tỵ(5), Lưu niên sang Mùi(7)
    const cycle2027 = recalculateChartAnnualCycle(maleChart, 2027);
    expect(cycle2027.tieuVan.palaceChi).toBe(5);
    expect(cycle2027.luuNien.palaceChi).toBe(7);

    // Kiểm tra Nữ đi nghịch Tiểu vận (cùng ngày giờ sinh 1990, xem năm 2027 tuổi 38):
    // Khởi Thìn(4), đi nghịch 37 bước (37 % 12 = 1) -> Mão (3)
    const femaleChart = calculateTuViChart({
      gender: "female",
      calendarType: "lunar",
      year: 1990,
      month: 4,
      day: 15,
      hour: 9,
      hourStatus: "exact",
      timezoneOffset: 7,
      viewYear: 2027,
    });
    expect(femaleChart.annualCycle.tieuVan.direction).toBe("nghich");
    expect(femaleChart.annualCycle.tieuVan.palaceChi).toBe(3);
  });
});
