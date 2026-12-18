import { describe, expect, it } from 'vitest';
import { buildTuViChart } from '../../tuvi-engine/src/engine';
import {
  analyzeAuspiciousDay,
  checkCoupleCompatibility,
  checkHouseBuildingAge,
} from '../../tuvi-engine/src/tools-calculator';
import { generateDetailedReport } from '../src/detailed-report';

describe('MỆNH BÀN — Detailed 14-Chapter Report (Unlocked)', () => {
  it('Tính đúng Tuần/Triệt, Chủ Mệnh/Thân, Cân lượng và mở khóa đủ 14 phần', () => {
    const chart = buildTuViChart({
      gender: 'MALE',
      calendarType: 'SOLAR',
      year: 1990,
      month: 1,
      day: 27,
      hour: 0,
      minute: 30,
      timeCertainty: 'EXACT',
      targetYear: 2026,
    });

    // Canh Ngọ (1990): Tuần tại Tuất(10)-Hợi(11); Triệt tại Ngọ(6)-Mùi(7)
    expect(chart.tuanChiIndices).toEqual([10, 11]);
    expect(chart.trietChiIndices).toEqual([6, 7]);
    expect(chart.chuMenh).toBe('Lộc Tồn'); // Mệnh tại Dần -> Lộc Tồn
    expect(chart.chuThan).toBe('Hỏa Tinh'); // Tuổi Ngọ -> Hỏa Tinh
    expect(chart.canLuong).not.toBeNull();
    expect(chart.annualCycle?.luuNienStarsByChi[6]).toContain('L.Thái Tuế');

    const report = generateDetailedReport(chart);
    expect(report.isPartialDueToUnknownHour).toBe(false);
    expect(report.part1Overview.palaceScorecard).toHaveLength(12);
    expect(report.palaceChapters).toHaveLength(12);
    expect(report.palaceChapters[0].partNumber).toBe(2);
    expect(report.palaceChapters[11].partNumber).toBe(13);
    expect(report.palaceChapters[0].cards.length).toBeGreaterThanOrEqual(8);
    expect(report.part14Annual.available).toBe(true);
    expect(report.part14Annual.monthlyHighlights).toHaveLength(12);
  });

  it('Tính đúng các công cụ Xem Ngày, Tuổi Vợ Chồng và Tuổi Làm Nhà', () => {
    const dayInfo = analyzeAuspiciousDay(2026, 12, 18, 'KHAI_TRUONG');
    expect(dayInfo.goodHours).toHaveLength(6);
    expect(dayInfo.dayCanChi.length).toBeGreaterThan(0);

    const couple = checkCoupleCompatibility(1995, 1997);
    expect(couple.score).toBeGreaterThanOrEqual(35);

    const house = checkHouseBuildingAge(1990, 2026);
    expect(house.nominalAge).toBe(37);
    expect(house.kimLauStatus).toContain('Kim Lâu'); // 37 % 9 = 1 -> Kim Lâu Thân
  });
});
