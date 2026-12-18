import { DIA_CHI, mod } from "../tuvi/constants";
import { recalculateChartAnnualCycle } from "../tuvi/engine";
import { AnnualFortuneReport, AnnualFortuneSection, PalaceData, TuViChart } from "../tuvi/types";

function describePalaceStars(palace: PalaceData): string {
  const main = palace.mainStars.map((s) => s.name);
  const cat = palace.auxStars
    .filter((s) => s.group === "cat_tinh" || (s.group === "tu_hoa" && s.nature === "cat"))
    .map((s) => s.name)
    .slice(0, 4);
  const sat = palace.auxStars
    .filter((s) => s.group === "sat_tinh" || s.id === "hoa_ky")
    .map((s) => s.name)
    .slice(0, 3);

  const parts: string[] = [];
  parts.push(
    main.length > 0
      ? `Chính tinh ${main.join(", ")}`
      : "Vô Chính Diệu (tham chiếu đối cung)"
  );
  if (cat.length > 0) parts.push(`Cát tinh ${cat.join(", ")}`);
  if (sat.length > 0) parts.push(`lưu ý ${sat.join(", ")}`);
  return parts.join("; ");
}

/**
 * Sinh báo cáo Vận trình theo năm với nguyên tắc PHÂN TÁCH RẠCH RÒI:
 * - Đại vận (khung 10 năm)
 * - Tiểu vận / Tiểu hạn (chuyển dịch 1 năm theo giới tính & Chi năm sinh)
 * - Lưu niên (Lưu Niên Thái Tuế tại Chi năm xem + Sao Lưu theo Can Chi năm xem)
 */
export function generateAnnualFortuneReport(
  chart: TuViChart,
  targetYear: number
): AnnualFortuneReport {
  const cycle = recalculateChartAnnualCycle(chart, targetYear);

  const daiVanPalace = cycle.daiVan ? chart.palaces[cycle.daiVan.palaceChi] : null;
  const tieuVanPalace = chart.palaces[cycle.tieuVan.palaceChi];
  const luuNienPalace = chart.palaces[cycle.luuNien.palaceChi];

  const luuNienStarsHere = cycle.luuNien.transitStarsByChi[luuNienPalace.chiIndex] ?? [];
  const tieuVanTransitStars = cycle.luuNien.transitStarsByChi[tieuVanPalace.chiIndex] ?? [];

  // Cung Quan Lộc & Tài Bạch của Lưu niên (tam hợp từ cung Lưu Niên Thái Tuế: +4 Quan, +8 Tài)
  const lnQuanPalace = chart.palaces[mod(luuNienPalace.chiIndex + 4, 12)];
  const lnTaiPalace = chart.palaces[mod(luuNienPalace.chiIndex + 8, 12)];
  const lnPhuThePalace = chart.palaces[mod(luuNienPalace.chiIndex + 10, 12)];
  const lnDienPalace = chart.palaces[mod(luuNienPalace.chiIndex + 3, 12)];

  const cycleSeparationNote =
    `Trong Tử Vi Đẩu Số Nam Phái, ba lớp vận trình năm ${targetYear} (${cycle.targetYearCanChi}, ${cycle.lunarAge} tuổi mụ) có vai trò độc lập và không đánh đồng với nhau: ` +
    `(1) ĐẠI VẬN là bối cảnh 10 năm ${
      cycle.daiVan
        ? `(${cycle.daiVan.startAge}–${cycle.daiVan.endAge} tuổi tại cung ${cycle.daiVan.palaceName} – ${cycle.daiVan.canChi})`
        : "(ngoài dải tuổi 120 năm hoặc trước tuổi khởi Đại vận)"
    }; ` +
    `(2) TIỂU VẬN (Tiểu hạn) là chuyển động 1 năm theo Chi năm sinh và giới tính, đóng tại cung ${cycle.tieuVan.chiName} (${cycle.tieuVan.palaceName} gốc); ` +
    `(3) LƯU NIÊN lấy cung Lưu Niên Thái Tuế tại đúng Địa Chi năm xem là cung ${cycle.luuNien.chiName} (${cycle.luuNien.palaceName} gốc), kết hợp các sao Lưu và Lưu Tứ Hóa năm ${cycle.targetYearCanChi}.`;

  const sections: AnnualFortuneSection[] = [
    {
      key: "overview",
      title: `Tổng quan năm ${targetYear} (${cycle.targetYearCanChi})`,
      content: `Bước sang năm ${cycle.targetYearCanChi} (${cycle.lunarAge} tuổi mụ), trọng tâm vận trình chịu chi phối đồng thời bởi bối cảnh Đại vận ${
        daiVanPalace ? `tại cung ${daiVanPalace.palaceName} (${daiVanPalace.canChi})` : "nền tảng"
      }, cung Tiểu vận tại ${tieuVanPalace.canChi} (${tieuVanPalace.palaceName} gốc) và cung Lưu niên Thái Tuế tại ${luuNienPalace.canChi} (${luuNienPalace.palaceName} gốc). Lưu Tứ Hóa năm nay kích hoạt mạnh các sao: Hóa Lộc tại ${cycle.luuNien.tuHoa.loc}, Hóa Quyền tại ${cycle.luuNien.tuHoa.quyen}, Hóa Khoa tại ${cycle.luuNien.tuHoa.khoa} và điểm cần thận trọng Hóa Kỵ tại ${cycle.luuNien.tuHoa.ky}.`,
      astrologicalBasis: [
        cycle.daiVan?.ruleNote ?? "Chưa bước vào hoặc vượt quá khung Đại vận chuẩn.",
        cycle.tieuVan.ruleNote,
        cycle.luuNien.ruleNote,
      ],
    },
    {
      key: "career",
      title: "Công việc & Sự nghiệp",
      content: `Trục Quan Lộc Lưu niên năm ${targetYear} rơi vào cung ${lnQuanPalace.canChi} (cung ${lnQuanPalace.palaceName} trên lá số gốc), nơi quy tụ ${describePalaceStars(lnQuanPalace)}. Kết hợp với Lưu Hóa Quyền tại sao ${cycle.luuNien.tuHoa.quyen} và Lưu Hóa Khoa tại ${cycle.luuNien.tuHoa.khoa}, năm nay phù hợp để củng cố năng lực chuyên môn, chuẩn hóa quy trình làm việc và chủ động nhận trách nhiệm trong phạm vi kiểm soát.`,
      astrologicalBasis: [
        `Quan Lộc Lưu niên đóng tại ${lnQuanPalace.canChi} (${lnQuanPalace.palaceName} gốc).`,
        `Lưu Hóa Quyền (${cycle.luuNien.tuHoa.quyen}) & Lưu Hóa Khoa (${cycle.luuNien.tuHoa.khoa}).`,
        ...(cycle.luuNien.transitStarsByChi[lnQuanPalace.chiIndex]?.length
          ? [
              `Sao Lưu nhập Quan Lộc Lưu niên: ${cycle.luuNien.transitStarsByChi[lnQuanPalace.chiIndex]
                .map((s) => s.name)
                .join(", ")}.`,
            ]
          : []),
      ],
    },
    {
      key: "finance",
      title: "Tài chính & Nguồn lực",
      content: `Trục Tài Bạch Lưu niên đóng tại cung ${lnTaiPalace.canChi} (cung ${lnTaiPalace.palaceName} gốc) với ${describePalaceStars(lnTaiPalace)}. Lưu Hóa Lộc năm ${cycle.targetYearCanChi} kích hoạt sao ${cycle.luuNien.tuHoa.loc}, mở ra tín hiệu tích cực cho dòng thu gắn với giá trị thực tế. Tuy nhiên, cần quan sát vị trí Lưu Hóa Kỵ (${cycle.luuNien.tuHoa.ky}) cùng Lưu Kình/Đà để kiểm soát chi phí phát sinh và tránh các cam kết tài chính vội vàng.`,
      astrologicalBasis: [
        `Tài Bạch Lưu niên đóng tại ${lnTaiPalace.canChi} (${lnTaiPalace.palaceName} gốc).`,
        `Lưu Hóa Lộc tại ${cycle.luuNien.tuHoa.loc}; Lưu Hóa Kỵ tại ${cycle.luuNien.tuHoa.ky}.`,
        ...(cycle.luuNien.transitStarsByChi[lnTaiPalace.chiIndex]?.length
          ? [
              `Sao Lưu tại Tài Bạch Lưu niên: ${cycle.luuNien.transitStarsByChi[lnTaiPalace.chiIndex]
                .map((s) => s.name)
                .join(", ")}.`,
            ]
          : []),
      ],
    },
    {
      key: "love",
      title: "Tình cảm & Giao tiếp thân mật",
      content: `Cung Phu Thê Lưu niên nằm tại ${lnPhuThePalace.canChi} (cung ${lnPhuThePalace.palaceName} gốc), mang tính chất của ${describePalaceStars(lnPhuThePalace)}. Trong năm nay, chất lượng quan hệ tình cảm phụ thuộc nhiều vào sự chủ động chia sẻ và lắng nghe, đặc biệt ở những giai đoạn lịch trình công việc bận rộn hoặc khi Lưu Hóa Kỵ tạo tâm lý nhạy cảm hơn thường lệ.`,
      astrologicalBasis: [
        `Phu Thê Lưu niên đóng tại ${lnPhuThePalace.canChi} (${lnPhuThePalace.palaceName} gốc).`,
        ...(cycle.luuNien.transitStarsByChi[lnPhuThePalace.chiIndex]?.length
          ? [
              `Sao Lưu tại Phu Thê Lưu niên: ${cycle.luuNien.transitStarsByChi[lnPhuThePalace.chiIndex]
                .map((s) => s.name)
                .join(", ")}.`,
            ]
          : ["Không có sát tinh lưu niên tập trung trực tiếp tại cung Phu Thê Lưu niên."]),
      ],
    },
    {
      key: "family",
      title: "Gia đình & Không gian sống",
      content: `Cung Điền Trạch Lưu niên đóng tại ${lnDienPalace.canChi} (cung ${lnDienPalace.palaceName} gốc) với ${describePalaceStars(lnDienPalace)}. Đây là giai đoạn thuận lợi để rà soát lại nếp sinh hoạt chung, chăm chút không gian sống hoặc lập kế hoạch sắp xếp tài sản gia đình một cách rõ ràng, minh bạch.`,
      astrologicalBasis: [
        `Điền Trạch Lưu niên đóng tại ${lnDienPalace.canChi} (${lnDienPalace.palaceName} gốc).`,
        ...(tieuVanTransitStars.length
          ? [`Sao Lưu hội tại cung Tiểu vận (${tieuVanPalace.canChi}): ${tieuVanTransitStars.map((s) => s.name).join(", ")}.`]
          : []),
      ],
    },
    {
      key: "timing",
      title: "Những thời điểm cần chú ý & Lời khuyên tham khảo",
      content: `Khi kết hợp cả 3 tầng vận trình, những tháng Âm lịch mà Nguyệt hạn đi qua cung chứa Lưu Hóa Kỵ (${cycle.luuNien.tuHoa.ky}), Lưu Kình Dương – Lưu Đà La hoặc đối xung cung Tiểu vận là thời điểm nên giảm tốc độ, kiểm tra kỹ hợp đồng/giấy tờ và ưu tiên nghỉ ngơi. Ngược lại, các tháng đi qua cung Lưu Lộc Tồn hoặc Lưu Hóa Lộc thích hợp để triển khai kế hoạch đã chuẩn bị kỹ.`,
      astrologicalBasis: [
        `Sao Lưu tại cung Lưu Niên Thái Tuế (${luuNienPalace.canChi}): ${luuNienStarsHere.map((s) => s.name).join(", ") || "Lưu Thái Tuế"}.`,
        `Tất cả nhận định theo năm đều mang tính tham khảo nhịp điệu; quyết định thực tế luôn cần căn cứ dữ kiện khách quan.`,
      ],
    },
  ];

  // 4 mốc tháng Âm lịch đáng lưu ý (quy ước Nguyệt hạn khởi từ cung Tiểu vận ngược tới tháng sinh, thuận tới giờ sinh làm tháng 1)
  const month1Chi = mod(
    tieuVanPalace.chiIndex - (chart.effectiveLunarDate.month - 1) + (chart.hourChiIndex ?? 0),
    12
  );
  const keyMonthsToWatch = [1, 4, 7, 10].map((m) => {
    const mChi = mod(month1Chi + (m - 1), 12);
    const p = chart.palaces[mChi];
    const transits = cycle.luuNien.transitStarsByChi[mChi] ?? [];
    const hasCaution = transits.some((s) => s.nature === "hung") || p.auxStars.some((s) => s.id === "hoa_ky");
    const hasSupport = transits.some((s) => s.nature === "cat") || p.auxStars.some((s) => s.id === "loc_ton" || s.id === "hoa_loc");

    let focus = `Nguyệt hạn qua cung ${p.palaceName} (${p.canChi}) — thích hợp duy trì nhịp độ ổn định và rà soát tiến độ.`;
    if (hasSupport && !hasCaution) {
      focus = `Nguyệt hạn qua cung ${p.palaceName} (${p.canChi}) có cát khí hỗ trợ — thuận lợi mở rộng kết nối hoặc triển khai kế hoạch đã chuẩn bị.`;
    } else if (hasCaution) {
      focus = `Nguyệt hạn qua cung ${p.palaceName} (${p.canChi}) có sao lưu cần lưu ý (${transits.filter((s) => s.nature === "hung").map((s) => s.name).join(", ") || "điểm nhạy cảm"}) — nên thận trọng trong giao tiếp, giấy tờ và giữ cân bằng sức khỏe.`;
    }
    return {
      lunarMonth: m,
      chiName: DIA_CHI[mChi],
      focus,
    };
  });

  return {
    targetYear,
    targetYearCanChi: cycle.targetYearCanChi,
    lunarAge: cycle.lunarAge,
    cycleSeparationNote,
    cycle,
    sections,
    keyMonthsToWatch,
  };
}
