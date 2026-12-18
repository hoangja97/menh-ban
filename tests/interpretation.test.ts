import { describe, expect, it } from "vitest";
import { askChartAssistant } from "@/lib/ai/assistant";
import { SqliteChartRepository } from "@/lib/db/sqliteRepository";
import { generateAnnualFortuneReport } from "@/lib/interpretation/annual";
import { generateChartInterpretation } from "@/lib/interpretation/generator";
import { calculateTuViChart } from "@/lib/tuvi/engine";

describe("Bộ máy luận giải, Trợ lý AI có cơ sở & SQLite Repository", () => {
  const sampleChart = calculateTuViChart({
    displayName: "Nguyễn Minh",
    gender: "male",
    calendarType: "solar",
    year: 1992,
    month: 8,
    day: 15,
    hour: 8,
    minute: 30,
    hourStatus: "exact",
    timezoneOffset: 7,
    viewYear: 2026,
  });

  it("tạo đủ 8 chuyên mục luận giải có cơ sở sao/cung và không dùng ngôn ngữ phán tuyệt đối", () => {
    const sections = generateChartInterpretation(sampleChart);
    expect(sections).toHaveLength(8);
    expect(sections.map((s) => s.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);

    const forbiddenPhrases = [
      "chắc chắn sẽ chết",
      "chắc chắn phá sản",
      "số phận đã an bài",
      "không thể tránh khỏi tai họa",
    ];

    for (const s of sections) {
      expect(s.summary.length).toBeGreaterThan(40);
      expect(s.basis.length).toBeGreaterThan(0);
      expect(s.strengths.length).toBeGreaterThan(0);
      expect(s.cautions.length).toBeGreaterThan(0);
      expect(s.advice.length).toBeGreaterThan(0);

      const fullText = [s.summary, ...s.cautions, ...s.advice].join(" ").toLowerCase();
      for (const phrase of forbiddenPhrases) {
        expect(fullText).not.toContain(phrase);
      }
    }
  });

  it("sinh báo cáo vận trình năm với 6 mục và tách biệt Đại vận / Tiểu vận / Lưu niên", () => {
    const report = generateAnnualFortuneReport(sampleChart, 2026);
    expect(report.targetYear).toBe(2026);
    expect(report.sections).toHaveLength(6);
    expect(report.keyMonthsToWatch).toHaveLength(4);
    expect(report.cycleSeparationNote).toContain("ĐẠI VẬN");
    expect(report.cycleSeparationNote).toContain("TIỂU VẬN");
    expect(report.cycleSeparationNote).toContain("LƯU NIÊN");
  });

  it("Trợ lý AI trả lời đúng vị trí cung/sao từ lá số thật", async () => {
    const res = await askChartAssistant({
      chart: sampleChart,
      question: "Cung Quan Lộc của tôi có sao gì?",
    });
    const quanPalace = sampleChart.palaces.find((p) => p.palaceKey === "quan_loc")!;
    expect(res.answer).toContain(quanPalace.canChi);
    expect(res.groundedFactsUsed.length).toBeGreaterThan(0);
  });

  it("SQLite repository lưu, đọc, liệt kê và xóa vĩnh viễn lá số cùng lịch sử chat", () => {
    const repo = new SqliteChartRepository(":memory:");
    const saved = repo.saveChart(sampleChart);
    expect(saved.id).toBeTruthy();

    const fetched = repo.getChartById(saved.id);
    expect(fetched?.displayName).toBe("Nguyễn Minh");
    expect(fetched?.chart.yearCanChi).toBe("Nhâm Thân");

    repo.addAiMessage(saved.id, "user", "Hỏi thử", "user");
    repo.addAiMessage(saved.id, "assistant", "Trả lời thử", "menh-ban-grounded-engine");
    expect(repo.listAiMessages(saved.id)).toHaveLength(2);

    expect(repo.listCharts()).toHaveLength(1);
    expect(repo.deleteChart(saved.id)).toBe(true);
    expect(repo.getChartById(saved.id)).toBeNull();
    expect(repo.listAiMessages(saved.id)).toHaveLength(0);
  });
});
