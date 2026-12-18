import { describe, expect, it } from 'vitest';
import { answerChartQuestion, buildGroundedSystemPrompt } from '../../ai-assistant/src/assistant';
import { buildTuViChart } from '../../tuvi-engine/src/engine';
import { generateChartInterpretation } from '../src/engine';

describe('MỆNH BÀN — Module 4: Rule Engine 8 mục & Trợ lý AI bám sát JSON', () => {
  it('Sinh đủ 8 hạng mục luận giải từ lá số Canh Ngọ 1990 (có trích dẫn cung và sao thật)', () => {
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

    const result = generateChartInterpretation(chart);
    expect(result.isPartialDueToUnknownHour).toBe(false);
    expect(result.sections).toHaveLength(8);
    expect(result.sections.every((s) => s.available)).toBe(true);

    const suNghiep = result.sections.find((s) => s.key === 'SU_NGHIEP')!;
    expect(suNghiep.palacesUsed[0]).toContain('Quan Lộc');
    expect(suNghiep.starsCited.some((s) => s.includes('Tử Vi'))).toBe(true);

    const vanTrinh = result.sections.find((s) => s.key === 'VAN_TRINH')!;
    expect(vanTrinh.summary).toContain('2026');
    expect(vanTrinh.summary).toContain('Bính Ngọ');
  });

  it('Không bịa đặt 12 cung khi thiếu giờ sinh', () => {
    const chart = buildTuViChart({
      gender: 'FEMALE',
      calendarType: 'LUNAR',
      year: 1995,
      month: 5,
      day: 10,
      timeCertainty: 'UNKNOWN',
    });

    const result = generateChartInterpretation(chart);
    expect(result.isPartialDueToUnknownHour).toBe(true);
    expect(result.sections.find((s) => s.key === 'TONG_QUAN')?.available).toBe(true);
    expect(result.sections.find((s) => s.key === 'SU_NGHIEP')?.available).toBe(false);
  });

  it('Trợ lý AI tạo system prompt bám sát JSON và fallback trả lời đúng dữ liệu lá số', async () => {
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

    const prompt = buildGroundedSystemPrompt(chart);
    expect(prompt).toContain('Tử Vi');
    expect(prompt).toContain('Lộ Bàng Thổ');

    const res = await answerChartQuestion({
      chart,
      question: 'Công danh và sự nghiệp của tôi thế nào?',
    });
    expect(res.answer).toContain('Quan Lộc');
    expect(res.answer).toContain('Tử Vi');
  });
});
