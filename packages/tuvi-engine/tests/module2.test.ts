import { describe, expect, it } from 'vitest';
import { buildTuViChart } from '../src/engine';
import { convertSolarToLunar } from '../src/vietnamese-calendar';

describe('MỆNH BÀN — Module 2: Lịch UTC+7, Phụ Tinh, Tứ Hóa, Miếu Hãm & Vận Hạn', () => {
  it('Quy đổi Dương lịch -> Âm lịch Việt Nam (UTC+7) chính xác cả năm thường và tháng nhuận', () => {
    expect(convertSolarToLunar(1990, 1, 27, 7)).toEqual({
      year: 1990,
      month: 1,
      day: 1,
      isLeapMonth: false,
    });
    expect(convertSolarToLunar(1990, 6, 23, 7)).toEqual({
      year: 1990,
      month: 5,
      day: 1,
      isLeapMonth: true,
    });
    expect(convertSolarToLunar(2023, 3, 22, 7)).toEqual({
      year: 2023,
      month: 2,
      day: 1,
      isLeapMonth: true,
    });
    expect(convertSolarToLunar(2024, 2, 10, 7)).toEqual({
      year: 2024,
      month: 1,
      day: 1,
      isLeapMonth: false,
    });
  });

  it('An đầy đủ Phụ tinh, Miếu/Hãm, Tứ Hóa và Tiểu Vận/Lưu Niên cho lá số mẫu Canh Ngọ 1990 xem năm 2026', () => {
    const chart = buildTuViChart({
      gender: 'MALE',
      calendarType: 'SOLAR',
      year: 1990,
      month: 1,
      day: 27,
      hour: 0,
      minute: 30,
      timeCertainty: 'EXACT',
      tuHoaSchool: 'NAM_PHAI',
      targetYear: 2026,
    });

    expect(chart.metadata.engineVersion).toBe('0.2.0');
    expect(chart.metadata.pendingVerificationModules).toHaveLength(0);

    // Kiểm tra Miếu/Hãm Chính Tinh
    const ngo = chart.palaces.find((p) => p.chiIndex === 6)!;
    const tuVi = ngo.stars.find((s) => s.code === 'TU_VI')!;
    expect(tuVi.brightness).toBe('MIEU');

    // Kiểm tra Phụ tinh trọng yếu
    const thin = chart.palaces.find((p) => p.chiIndex === 4)!;
    const tuat = chart.palaces.find((p) => p.chiIndex === 10)!;
    const than = chart.palaces.find((p) => p.chiIndex === 8)!;
    const dau = chart.palaces.find((p) => p.chiIndex === 9)!;
    const mui = chart.palaces.find((p) => p.chiIndex === 7)!;

    expect(thin.stars.some((s) => s.code === 'TA_PHU')).toBe(true);
    expect(tuat.stars.some((s) => s.code === 'HUU_BAT')).toBe(true);
    expect(tuat.stars.some((s) => s.code === 'VAN_XUONG')).toBe(true);
    expect(thin.stars.some((s) => s.code === 'VAN_KHUC')).toBe(true);

    expect(than.stars.some((s) => s.code === 'LOC_TON')).toBe(true);
    expect(dau.stars.some((s) => s.code === 'KINH_DUONG')).toBe(true);
    expect(mui.stars.some((s) => s.code === 'DA_LA')).toBe(true);
    expect(ngo.stars.some((s) => s.code === 'THAI_TUE')).toBe(true);

    // Kiểm tra Tứ Hóa năm Canh (Nam Phái): Thái Dương Lộc, Vũ Khúc Quyền, Thái Âm Khoa, Thiên Đồng Kỵ
    const allStars = chart.palaces.flatMap((p) => p.stars);
    expect(allStars.find((s) => s.code === 'THAI_DUONG')?.tuHoa).toBe('HOA_LOC');
    expect(allStars.find((s) => s.code === 'VU_KHUC')?.tuHoa).toBe('HOA_QUYEN');
    expect(allStars.find((s) => s.code === 'THAI_AM')?.tuHoa).toBe('HOA_KHOA');
    expect(allStars.find((s) => s.code === 'THIEN_DONG')?.tuHoa).toBe('HOA_KY');

    // Kiểm tra Vận hạn năm 2026 (Bính Ngọ, 37 tuổi mụ)
    expect(chart.annualCycle).toBeDefined();
    expect(chart.annualCycle!.nominalAge).toBe(37);
    expect(chart.annualCycle!.targetYearCanName).toBe('Bính');
    expect(chart.annualCycle!.targetYearChiName).toBe('Ngọ');
    expect(chart.annualCycle!.daiVanChiIndex).toBe(5); // Đại vận 35–44 tại Tỵ (Điền Trạch)
    expect(chart.annualCycle!.tieuVanChiIndex).toBe(4); // Thìn
    expect(chart.annualCycle!.luuThaiTueChiIndex).toBe(6); // Ngọ
    expect(chart.annualCycle!.monthlyChiIndices).toHaveLength(12);
    expect(new Set(chart.annualCycle!.monthlyChiIndices).size).toBe(12);
  });
});
