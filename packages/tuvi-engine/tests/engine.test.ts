import { describe, expect, it } from 'vitest';
import { LunarCalendarProvider } from '../src/calendar';
import { buildTuViChart } from '../src/engine';
import { calculateThienPhuPosition, calculateTuViPosition } from '../src/major-stars';
import { CucValue } from '../src/types';

// Mock provider cố định các mốc lịch đã kiểm chứng để test độc lập lõi Tử Vi
const verifiedCalendarMock: LunarCalendarProvider = {
  solarToLunar: (y, m, d) => {
    if (y === 1990 && m === 1 && d === 27) {
      return { year: 1990, month: 1, day: 1, isLeapMonth: false }; // Mùng 1 Tết Canh Ngọ
    }
    throw new Error(`Chưa nạp dữ liệu test cho ngày ${y}-${m}-${d}`);
  },
};

describe('MỆNH BÀN — Core Tu Vi Engine (Module 1)', () => {
  it('Lá số mẫu kiểm chứng: Dương Nam, 01/01/1990 Âm lịch (Canh Ngọ), giờ Tý (00:30)', () => {
    const chart = buildTuViChart(
      {
        gender: 'MALE',
        calendarType: 'SOLAR',
        year: 1990,
        month: 1,
        day: 27,
        hour: 0,
        minute: 30,
        timeCertainty: 'EXACT',
      },
      verifiedCalendarMock
    );

    expect(chart.yearCanName).toBe('Canh');
    expect(chart.yearChiName).toBe('Ngọ');
    expect(chart.napAm.name).toBe('Lộ Bàng Thổ');
    expect(chart.yinYangLabel).toBe('Dương Nam');
    expect(chart.menhChiIndex).toBe(2); // Cung Dần
    expect(chart.thanChiIndex).toBe(2); // Mệnh Thân đồng cung tại Dần
    expect(chart.cuc.name).toBe('Thổ Ngũ Cục'); // Mậu Dần -> Thành Đầu Thổ -> Thổ Ngũ Cục

    // Kiểm tra vị trí Tử Vi (Ngày 1, Thổ Ngũ Cục -> Ngọ = 6) và Thiên Phủ (Tuất = 10)
    const ngoPalace = chart.palaces.find((p) => p.chiIndex === 6)!;
    const tuatPalace = chart.palaces.find((p) => p.chiIndex === 10)!;
    expect(ngoPalace.stars.some((s) => s.code === 'TU_VI')).toBe(true);
    expect(tuatPalace.stars.some((s) => s.code === 'THIEN_PHU')).toBe(true);

    // Kiểm tra Tam Hợp Mệnh (Dần 2) - Quan Lộc (Ngọ 6) - Tài Bạch (Tuất 10)
    expect(ngoPalace.palaceKey).toBe('QUAN_LOC');
    expect(tuatPalace.palaceKey).toBe('TAI_BACH');

    // Kiểm tra Đại vận Dương Nam đi thuận khởi tại Dần (5–14), Mão (15–24)
    const danPalace = chart.palaces.find((p) => p.chiIndex === 2)!;
    const maoPalace = chart.palaces.find((p) => p.chiIndex === 3)!;
    expect(danPalace.majorCycleStartAge).toBe(5);
    expect(maoPalace.majorCycleStartAge).toBe(15);
  });

  it('Bất biến toán học: Tử Vi và Thiên Phủ luôn đối xứng qua trục Dần(2)–Thân(8)', () => {
    const cucs: CucValue[] = [2, 3, 4, 5, 6];
    for (const cuc of cucs) {
      for (let day = 1; day <= 30; day++) {
        const tuVi = calculateTuViPosition(day, cuc);
        const thienPhu = calculateThienPhuPosition(tuVi);
        expect((tuVi + thienPhu) % 12).toBe(4);
      }
    }
  });

  it('Không giả lập 12 cung khi người dùng chọn Không nhớ giờ sinh', () => {
    const chart = buildTuViChart(
      {
        gender: 'FEMALE',
        calendarType: 'LUNAR',
        year: 1995,
        month: 5,
        day: 10,
        timeCertainty: 'UNKNOWN',
      },
      verifiedCalendarMock
    );

    expect(chart.palaces).toHaveLength(0);
    expect(chart.menhChiIndex).toBeNull();
    expect(chart.warnings.some((w) => w.code === 'UNKNOWN_BIRTH_HOUR')).toBe(true);
  });
});
