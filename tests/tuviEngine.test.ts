import { describe, expect, it } from "vitest";
import { calculateTuViChart } from "@/lib/tuvi/engine";
import { calculateThienPhuChi, calculateTuViChi } from "@/lib/tuvi/mainStars";
import { mod } from "@/lib/tuvi/constants";

describe("Bộ máy tính toán Tử Vi Đẩu Số Nam Phái", () => {
  it("kiểm chứng bảng vị trí sao Tử Vi trên cả 5 Cục (Vân Đằng Thái Thứ Lang)", () => {
    // Thủy Nhị Cục (2): mùng 1 -> Sửu(1), mùng 2 -> Dần(2), mùng 3 -> Dần(2), mùng 4 -> Mão(3)
    expect(calculateTuViChi(1, 2)).toBe(1);
    expect(calculateTuViChi(2, 2)).toBe(2);
    expect(calculateTuViChi(3, 2)).toBe(2);
    expect(calculateTuViChi(4, 2)).toBe(3);

    // Mộc Tam Cục (3): mùng 1 -> Thìn(4), mùng 2 -> Sửu(1), mùng 3 -> Dần(2)
    expect(calculateTuViChi(1, 3)).toBe(4);
    expect(calculateTuViChi(2, 3)).toBe(1);
    expect(calculateTuViChi(3, 3)).toBe(2);

    // Kim Tứ Cục (4): mùng 1 -> Hợi(11), mùng 2 -> Thìn(4), mùng 3 -> Sửu(1), mùng 4 -> Dần(2)
    expect(calculateTuViChi(1, 4)).toBe(11);
    expect(calculateTuViChi(2, 4)).toBe(4);
    expect(calculateTuViChi(3, 4)).toBe(1);
    expect(calculateTuViChi(4, 4)).toBe(2);

    // Thổ Ngũ Cục (5): mùng 1 -> Ngọ(6), mùng 2 -> Hợi(11), mùng 5 -> Dần(2)
    expect(calculateTuViChi(1, 5)).toBe(6);
    expect(calculateTuViChi(2, 5)).toBe(11);
    expect(calculateTuViChi(5, 5)).toBe(2);

    // Hỏa Lục Cục (6): mùng 1 -> Dậu(9), mùng 2 -> Ngọ(6), mùng 6 -> Dần(2)
    expect(calculateTuViChi(1, 6)).toBe(9);
    expect(calculateTuViChi(2, 6)).toBe(6);
    expect(calculateTuViChi(6, 6)).toBe(2);
  });

  it("đối chiếu lá số chuẩn: Nam, 01/01/1984 Âm lịch (Giáp Tý), giờ Tý (00:30)", () => {
    const chart = calculateTuViChart({
      displayName: "Mẫu kiểm chứng 1",
      gender: "male",
      calendarType: "lunar",
      year: 1984,
      month: 1,
      day: 1,
      hour: 0,
      minute: 30,
      hourStatus: "exact",
      timezoneOffset: 7,
      viewYear: 2026,
    });

    expect(chart.solarDate).toEqual({ day: 2, month: 2, year: 1984 });
    expect(chart.yearCanChi).toBe("Giáp Tý");
    expect(chart.napAmName).toBe("Hải Trung Kim");
    expect(chart.yinYangLabel).toBe("Dương Nam");
    expect(chart.daiVanDirection).toBe("thuan");

    // Tháng 1, giờ Tý -> Mệnh tại Dần (2), Thân đồng cung tại Dần (2)
    expect(chart.menhChi).toBe(2);
    expect(chart.thanChi).toBe(2);
    expect(chart.thanPalaceName).toBe("Mệnh");

    // Năm Giáp -> Ngũ Hổ Độn: Dần là Bính Dần -> Lư Trung Hỏa -> Hỏa Lục Cục (6)
    expect(chart.palaces[2].canChi).toBe("Bính Dần");
    expect(chart.cucNumber).toBe(6);
    expect(chart.cucName).toBe("Hỏa Lục Cục");

    // Ngày 1, Hỏa 6 cục -> Tử Vi tại Dậu (9), Thiên Phủ tại Mùi (7)
    const tuViPalace = chart.palaces.find((p) =>
      p.mainStars.some((s) => s.id === "tu_vi")
    );
    const thienPhuPalace = chart.palaces.find((p) =>
      p.mainStars.some((s) => s.id === "thien_phu")
    );
    expect(tuViPalace?.chiIndex).toBe(9);
    expect(thienPhuPalace?.chiIndex).toBe(calculateThienPhuChi(9));
    expect(thienPhuPalace?.chiIndex).toBe(7);

    // Đủ 14 Chính tinh duy nhất và đúng Tam hợp Tử-Vũ-Liêm, Sát-Phá-Tham
    const allMainStars = chart.palaces.flatMap((p) =>
      p.mainStars.map((s) => ({ id: s.id, chi: p.chiIndex }))
    );
    expect(allMainStars).toHaveLength(14);
    expect(new Set(allMainStars.map((s) => s.id)).size).toBe(14);

    const chiOf = (id: string) => allMainStars.find((s) => s.id === id)!.chi;
    expect(mod(chiOf("tu_vi") - chiOf("vu_khuc"), 12)).toBe(4);
    expect(mod(chiOf("tu_vi") - chiOf("liem_trinh"), 12)).toBe(8);
    expect(mod(chiOf("pha_quan") - chiOf("that_sat"), 12)).toBe(4);
    expect(mod(chiOf("tham_lang") - chiOf("pha_quan"), 12)).toBe(4);

    // Lộc Tồn năm Giáp tại Dần (2), Kình Dương Mão (3), Đà La Sửu (1)
    expect(chart.palaces[2].auxStars.some((s) => s.id === "loc_ton")).toBe(true);
    expect(chart.palaces[3].auxStars.some((s) => s.id === "kinh_duong")).toBe(true);
    expect(chart.palaces[1].auxStars.some((s) => s.id === "da_la")).toBe(true);

    // Tuần tại Tuất (10), Hợi (11); Triệt tại Thân (8), Dậu (9)
    expect(chart.tuanChiPair).toEqual([10, 11]);
    expect(chart.trietChiPair).toEqual([8, 9]);
    expect(chart.palaces[10].tuanKhong).toBe(true);
    expect(chart.palaces[9].trietKhong).toBe(true);

    // Tứ Hóa năm Giáp: Liêm Phá Vũ Dương
    expect(chart.tuHoaByYear).toEqual({
      loc: "Liêm Trinh",
      quyen: "Phá Quân",
      khoa: "Vũ Khúc",
      ky: "Thái Dương",
    });
  });

  it("phát sinh cảnh báo minh bạch khi thiếu giờ sinh, giờ không chắc hoặc sinh khung Dạ Tý (23h)", () => {
    const missingHour = calculateTuViChart({
      gender: "female",
      calendarType: "solar",
      year: 1995,
      month: 5,
      day: 12,
      hourStatus: "unknown",
      timezoneOffset: 7,
    });
    expect(missingHour.isComplete).toBe(false);
    expect(missingHour.warnings.some((w) => w.code === "MISSING_BIRTH_HOUR")).toBe(true);

    const uncertainHour = calculateTuViChart({
      gender: "female",
      calendarType: "solar",
      year: 1995,
      month: 5,
      day: 12,
      hour: 10,
      hourStatus: "uncertain",
      timezoneOffset: 7,
    });
    expect(uncertainHour.warnings.some((w) => w.code === "UNCERTAIN_BIRTH_HOUR")).toBe(true);

    const lateTy = calculateTuViChart({
      gender: "male",
      calendarType: "solar",
      year: 1995,
      month: 5,
      day: 12,
      hour: 23,
      minute: 15,
      hourStatus: "exact",
      timezoneOffset: 7,
    });
    expect(lateTy.warnings.some((w) => w.code === "LATE_TY_ROLLOVER")).toBe(true);
    expect(lateTy.effectiveLunarDate.julianDayNumber).toBe(
      lateTy.lunarDate.julianDayNumber + 1
    );
  });
});
