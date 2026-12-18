import type { PalaceData, StarPlacement, TuViChartResult } from '../../tuvi-engine/src/types';
import type { ChartInterpretationResult, InterpretationSection } from './types';

const MAJOR_STAR_TRAITS: Record<
  string,
  { core: string; positive: string; caution: string }
> = {
  TU_VI: {
    core: 'chủ về bản lĩnh, khí chất lãnh đạo và khả năng bao quát',
    positive: 'Có tố chất tổ chức, trọng chữ tín và dễ được người khác nể trọng.',
    caution: 'Cần tránh tâm lý tự tôn hoặc ôm đồm quá nhiều trách nhiệm một mình.',
  },
  THIEN_CO: {
    core: 'chủ về tư duy linh hoạt, mưu lược và khả năng thích nghi',
    positive: 'Nhạy bén trong phân tích, hợp các công việc cần sáng tạo và hoạch định.',
    caution: 'Dễ suy nghĩ nhiều, đôi khi phân tâm nếu thiếu mục tiêu cố định.',
  },
  THAI_DUONG: {
    core: 'chủ về sự minh bạch, nhiệt huyết và tinh thần cống hiến',
    positive: 'Quảng giao, thẳng thắn, dễ tạo ảnh hưởng tích cực trong tập thể.',
    caution: 'Cần chú ý cân bằng sức lực, tránh làm việc quá sức vì người khác.',
  },
  VU_KHUC: {
    core: 'chủ về tính kỷ luật, thực tế và năng lực quản trị tài chính',
    positive: 'Quyết đoán, bền bỉ, có khả năng biến kế hoạch thành kết quả cụ thể.',
    caution: 'Đôi khi hơi cứng nhắc trong giao tiếp, nên mềm mỏng hơn khi hợp tác.',
  },
  THIEN_DONG: {
    core: 'chủ về sự ôn hòa, giàu cảm xúc và khả năng dung hòa',
    positive: 'Dễ gần, có khiếu thưởng thức nghệ thuật và biết tìm niềm vui sống.',
    caution: 'Cần rèn tính kiên định khi đứng trước những quyết định lớn.',
  },
  LIEM_TRINH: {
    core: 'chủ về nguyên tắc, cá tính mạnh và tinh thần trách nhiệm',
    positive: 'Làm việc có chuẩn mực, sắc sảo và không ngại thử thách.',
    caution: 'Nên kiểm soát cảm xúc nóng nảy khi gặp tình huống trái ý.',
  },
  THIEN_PHU: {
    core: 'chủ về sự điềm đạm, tích lũy và khả năng bảo toàn thành quả',
    positive: 'Chín chắn, đáng tin cậy, giỏi giữ nhịp ổn định cho gia đình và công việc.',
    caution: 'Tránh quá an toàn mà bỏ lỡ cơ hội đổi mới cần thiết.',
  },
  THAI_AM: {
    core: 'chủ về sự tinh tế, nội tâm sâu sắc và khả năng quan sát',
    positive: 'Khéo léo, giàu lòng trắc ẩn, hợp hoạch định dài hạn và tích lũy.',
    caution: 'Dễ nhạy cảm với lời đánh giá từ bên ngoài.',
  },
  THAM_LANG: {
    core: 'chủ về khát vọng trải nghiệm, giao tiếp và sức hút cá nhân',
    positive: 'Đa tài, nhanh nhạy với xu hướng mới và giỏi kết nối quan hệ.',
    caution: 'Cần tập trung chiều sâu thay vì dàn trải quá nhiều hứng thú cùng lúc.',
  },
  CU_MON: {
    core: 'chủ về năng lực ngôn ngữ, phản biện và nghiên cứu chuyên sâu',
    positive: 'Sắc sảo trong lập luận, có khả năng nhìn ra vấn đề người khác bỏ sót.',
    caution: 'Lưu ý cách diễn đạt để tránh hiểu lầm hoặc tranh luận không cần thiết.',
  },
  THIEN_TUONG: {
    core: 'chủ về sự chuẩn mực, công bằng và vai trò điều phối',
    positive: 'Trọng nghĩa khí, đáng tin trong vai trò tham mưu hoặc quản lý.',
    caution: 'Cần giữ ranh giới rõ ràng khi giúp đỡ người khác.',
  },
  THIEN_LUONG: {
    core: 'chủ về tinh thần hướng thiện, che chở và kinh nghiệm sống',
    positive: 'Điềm tĩnh, có khả năng làm chỗ dựa tinh thần cho tập thể.',
    caution: 'Tránh tự đặt áp lực phải giải quyết mọi vấn đề thay cho người xung quanh.',
  },
  THAT_SAT: {
    core: 'chủ về ý chí độc lập, dứt khoát và tinh thần tiên phong',
    positive: 'Mạnh mẽ trước nghịch cảnh, dám nghĩ dám làm.',
    caution: 'Nên cân nhắc kỹ rủi ro trước khi hành động nhanh.',
  },
  PHA_QUAN: {
    core: 'chủ về sự đột phá, cải cách và sẵn sàng làm mới bản thân',
    positive: 'Không ngại thay đổi, phù hợp môi trường năng động hoặc khởi tạo cái mới.',
    caution: 'Cần xây dựng nền tảng dự phòng trước các bước ngoặt lớn.',
  },
};

function formatStarLabel(star: StarPlacement): string {
  const tags: string[] = [];
  if (star.brightness) {
    const map = { MIEU: 'Miếu', VUONG: 'Vượng', DAC: 'Đắc', BINH: 'Bình', HAM: 'Hãm' };
    tags.push(map[star.brightness]);
  }
  if (star.tuHoa) {
    const thMap = {
      HOA_LOC: 'Hóa Lộc',
      HOA_QUYEN: 'Hóa Quyền',
      HOA_KHOA: 'Hóa Khoa',
      HOA_KY: 'Hóa Kỵ',
    };
    tags.push(thMap[star.tuHoa]);
  }
  return tags.length > 0 ? `${star.name} (${tags.join(', ')})` : star.name;
}

function findPalace(chart: TuViChartResult, key: string): PalaceData | undefined {
  return chart.palaces.find((p) => p.palaceKey === key);
}

function getTamHopPalaces(chart: TuViChartResult, centerChi: number): PalaceData[] {
  const indices = [centerChi, (centerChi + 4) % 12, (centerChi + 8) % 12];
  return chart.palaces.filter((p) => indices.includes(p.chiIndex));
}

function summarizePalaceStars(palace: PalaceData): {
  majors: StarPlacement[];
  lucCat: StarPlacement[];
  lucSat: StarPlacement[];
  tuHoa: StarPlacement[];
  cited: string[];
} {
  const majors = palace.stars.filter((s) => s.category === 'CHINH_TINH');
  const lucCat = palace.stars.filter((s) => s.group === 'LUC_CAT');
  const lucSat = palace.stars.filter((s) => s.group === 'LUC_SAT');
  const tuHoa = palace.stars.filter((s) => Boolean(s.tuHoa));
  const cited = [...majors, ...lucCat, ...lucSat].map(formatStarLabel);
  return { majors, lucCat, lucSat, tuHoa, cited };
}

function buildPalaceSection(
  key: InterpretationSection['key'],
  title: string,
  palace: PalaceData | undefined,
  domainNoun: string,
  defaultAdvice: string
): InterpretationSection {
  if (!palace) {
    return {
      key,
      title,
      available: false,
      palacesUsed: [],
      starsCited: [],
      summary: `Chưa đủ dữ liệu giờ sinh để xác định cung ${domainNoun}.`,
      positives: [],
      cautions: ['Cần bổ sung giờ sinh chính xác để an đủ 12 cung.'],
      advice: 'Bạn có thể quay lại form nhập liệu để bổ sung giờ sinh hoặc đối chiếu các khung giờ ứng viên.',
    };
  }

  const { majors, lucCat, lucSat, tuHoa, cited } = summarizePalaceStars(palace);
  const palaceLabel = `Cung ${palace.palaceName} (${palace.canName} ${palace.chiName})`;
  const positives: string[] = [];
  const cautions: string[] = [];

  if (majors.length > 0) {
    for (const m of majors) {
      const trait = MAJOR_STAR_TRAITS[m.code];
      if (trait) {
        positives.push(`${m.name}: ${trait.positive}`);
        cautions.push(`${m.name}: ${trait.caution}`);
      }
    }
  } else {
    positives.push(`Cung ${palace.palaceName} Vô chính diệu: tính chất linh hoạt, chịu ảnh hưởng lớn từ các cung Tam hợp và Xung chiếu.`);
  }

  if (lucCat.length > 0) {
    positives.push(`Có cát tinh hỗ trợ (${lucCat.map((s) => s.name).join(', ')}), giúp tăng thuận lợi và quý nhân trợ lực.`);
  }
  if (lucSat.length > 0) {
    cautions.push(`Có sát tinh (${lucSat.map((s) => s.name).join(', ')}), cần rèn sự bình tĩnh và quản trị rủi ro.`);
  }
  if (tuHoa.length > 0) {
    const thText = tuHoa.map(formatStarLabel).join('; ');
    positives.push(`Điểm nhấn Tứ Hóa tại cung: ${thText}.`);
  }

  const majorSummary =
    majors.length > 0
      ? `có ${majors.map(formatStarLabel).join(' và ')} tọa thủ, ${majors
          .map((m) => MAJOR_STAR_TRAITS[m.code]?.core)
          .filter(Boolean)
          .join('; ')}.`
      : `thuộc cách Vô chính diệu, xu hướng ${domainNoun} mang tính thích ứng theo hoàn cảnh và đối tác.`;

  return {
    key,
    title,
    available: true,
    palacesUsed: [palaceLabel],
    starsCited: cited,
    summary: `Tại ${palaceLabel}, lá số ${majorSummary}`,
    positives,
    cautions,
    advice: defaultAdvice,
  };
}

/**
 * Rule Engine luận giải 8 hạng mục dựa hoàn toàn trên dữ liệu TuViChartResult đã tính.
 */
export function generateChartInterpretation(
  chart: TuViChartResult
): ChartInterpretationResult {
  const sections: InterpretationSection[] = [];

  // 1. Tổng quan bản mệnh
  const menh = findPalace(chart, 'MENH');
  if (!menh) {
    sections.push({
      key: 'TONG_QUAN',
      title: 'Tổng quan bản mệnh',
      available: true,
      palacesUsed: [],
      starsCited: [],
      summary: `Bản mệnh tuổi ${chart.yearCanName} ${chart.yearChiName} (${chart.yinYangLabel}), Ngũ Hành Nạp Âm là ${chart.napAm.name}. Do chưa có giờ sinh nên hệ thống chưa an 12 cung.`,
      positives: [`Nền tảng Nạp Âm ${chart.napAm.name} giúp nhận diện khí chất ngũ hành cốt lõi.`],
      cautions: ['Thiếu giờ sinh nên chưa thể xác định cung Mệnh, cung Thân và Cục.'],
      advice: 'Bổ sung giờ sinh để xem đầy đủ 8 hạng mục luận giải.',
    });
  } else {
    const tamHop = getTamHopPalaces(chart, menh.chiIndex);
    const { majors } = summarizePalaceStars(menh);
    const cited = tamHop.flatMap((p) =>
      p.stars.filter((s) => s.category === 'CHINH_TINH').map(formatStarLabel)
    );
    sections.push({
      key: 'TONG_QUAN',
      title: 'Tổng quan bản mệnh',
      available: true,
      palacesUsed: tamHop.map((p) => `${p.palaceName} (${p.canName} ${p.chiName})`),
      starsCited: cited,
      summary: `Lá số ${chart.yinYangLabel}, tuổi ${chart.yearCanName} ${chart.yearChiName}, Bản Mệnh ${chart.napAm.name}, ${chart.cuc.name}. Cung Mệnh an tại ${menh.canName} ${menh.chiName}${
        majors.length > 0
          ? ` với ${majors.map(formatStarLabel).join(', ')} tọa thủ.`
          : ' (Vô chính diệu).'
      }`,
      positives: [
        `Đại vận khởi từ ${menh.majorCycleStartAge} tuổi, đi ${
          chart.majorCycleDirection === 1 ? 'thuận' : 'nghịch'
        } theo quy ước ${chart.yinYangLabel}.`,
        ...majors
          .map((m) => MAJOR_STAR_TRAITS[m.code]?.positive)
          .filter((v): v is string => Boolean(v)),
      ],
      cautions: majors
        .map((m) => MAJOR_STAR_TRAITS[m.code]?.caution)
        .filter((v): v is string => Boolean(v)),
      advice:
        'Hiểu rõ điểm mạnh tự nhiên của bản mệnh giúp bạn chọn môi trường phát huy đúng sở trường thay vì chạy theo khuôn mẫu bên ngoài.',
    });
  }

  // 2..7 Các cung chuyên biệt
  sections.push(
    buildPalaceSection(
      'TINH_CACH',
      'Tính cách & tư duy',
      menh,
      'tính cách và tư duy',
      'Duy trì thói quen tự phản tư giúp phát huy ưu điểm của Chính tinh và tiết chế mặt cực đoan.'
    )
  );
  sections.push(
    buildPalaceSection(
      'SU_NGHIEP',
      'Công danh & sự nghiệp',
      findPalace(chart, 'QUAN_LOC'),
      'công danh sự nghiệp',
      'Kết hợp năng lực chuyên môn cốt lõi với kỹ năng phối hợp đội nhóm để tạo đà phát triển bền vững.'
    )
  );
  sections.push(
    buildPalaceSection(
      'TAI_CHINH',
      'Tài chính & tài lộc',
      findPalace(chart, 'TAI_BACH'),
      'tài chính và quản lý dòng tiền',
      'Ưu tiên nguyên tắc quản trị rủi ro và tích lũy dài hạn thay vì quyết định cảm tính.'
    )
  );
  sections.push(
    buildPalaceSection(
      'TINH_DUYEN',
      'Tình duyên & hôn nhân',
      findPalace(chart, 'PHU_THE'),
      'tình cảm và hôn nhân',
      'Sự lắng nghe và minh bạch kỳ vọng là yếu tố then chốt giúp mối quan hệ hài hòa.'
    )
  );

  // 6. Gia đình & mối quan hệ
  const phucDuc = findPalace(chart, 'PHUC_DUC');
  sections.push(
    buildPalaceSection(
      'GIA_DINH',
      'Gia đình & mối quan hệ',
      phucDuc,
      'gia đạo và nền tảng tinh thần',
      'Dành thời gian kết nối với gia đình và nuôi dưỡng đời sống tinh thần lành mạnh.'
    )
  );

  // 7. Sức khỏe
  sections.push(
    buildPalaceSection(
      'SUC_KHOE',
      'Sức khỏe & cân bằng',
      findPalace(chart, 'TAT_ACH'),
      'thể trạng và sức khỏe',
      'Chủ động khám sức khỏe định kỳ, giữ nhịp sinh hoạt điều độ và giải tỏa căng thẳng kịp thời.'
    )
  );

  // 8. Xu hướng vận trình
  if (!chart.annualCycle || chart.palaces.length === 0) {
    sections.push({
      key: 'VAN_TRINH',
      title: 'Xu hướng vận trình',
      available: false,
      palacesUsed: [],
      starsCited: [],
      summary: 'Chưa có thông tin năm xem hạn hoặc thiếu giờ sinh để tính Đại vận / Tiểu vận / Lưu niên.',
      positives: [],
      cautions: ['Cần nhập đầy đủ giờ sinh và năm muốn xem vận hạn.'],
      advice: 'Chọn năm xem vận hạn ở biểu mẫu để theo dõi Đại vận, Tiểu vận và Lưu Tứ Hóa.',
    });
  } else {
    const ac = chart.annualCycle;
    const tvPalace = chart.palaces.find((p) => p.chiIndex === ac.tieuVanChiIndex);
    const dvPalace = chart.palaces.find((p) => p.chiIndex === ac.daiVanChiIndex);
    sections.push({
      key: 'VAN_TRINH',
      title: `Xu hướng vận trình ${ac.targetYear}`,
      available: true,
      palacesUsed: [
        dvPalace ? `Đại vận: ${dvPalace.palaceName} (${dvPalace.canName} ${dvPalace.chiName})` : 'Đại vận: —',
        tvPalace ? `Tiểu vận: ${tvPalace.palaceName} (${tvPalace.canName} ${tvPalace.chiName})` : 'Tiểu vận: —',
      ],
      starsCited: ac.luuTuHoa.map((l) => `${l.starName} (${l.type})`),
      summary: `Năm ${ac.targetYear} (${ac.targetYearCanName} ${ac.targetYearChiName}, ${ac.nominalAge} tuổi mụ): Đại vận đang đi qua cung ${
        ac.daiVanPalaceName ?? '—'
      }, Tiểu vận tại cung ${ac.tieuVanPalaceName}, Lưu Thái Tuế tại ${ac.targetYearChiName}.`,
      positives: [
        `Lưu Tứ Hóa năm ${ac.targetYear}: ${ac.luuTuHoa
          .map((l) => `${l.starName} (${l.type.replace('HOA_', 'Hóa ')})`)
          .join(', ')}.`,
      ],
      cautions: [
        'Cần phân biệt rõ Đại vận (chu kỳ 10 năm) là nền tảng, còn Tiểu vận và Lưu Thái Tuế phản ánh nhịp biến động theo từng năm.',
      ],
      advice:
        'Lập kế hoạch theo từng quý dựa trên nhịp vận trình để chủ động chuẩn bị nguồn lực, không nên hành động vội vàng.',
    });
  }

  return {
    engineVersion: '0.2.0',
    isPartialDueToUnknownHour: chart.palaces.length === 0,
    sections,
  };
}
