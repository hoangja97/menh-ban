import { DIA_CHI, TU_HOA_LABELS } from '../../tuvi-engine/src/constants';
import { mod } from '../../tuvi-engine/src/core-calculator';
import type {
  CachCucItem,
  PalaceData,
  StarBrightness,
  StarPlacement,
  TuViChartResult,
} from '../../tuvi-engine/src/types';

export interface DetailConditionCard {
  title: string;
  rating: 'TOT' | 'BINH_HOA' | 'XAU';
  content: string;
}

export interface PalaceScore {
  palaceKey: string;
  palaceName: string;
  chiIndex: number;
  canChi: string;
  score: number;
  tier: 'RẤT TỐT' | 'TỐT' | 'KHÁ TỐT' | 'BÌNH HÒA' | 'CẦN LƯU Ý';
}

export interface PalaceChapter {
  partNumber: number; // 2..13
  palaceKey: string;
  palaceName: string;
  canChi: string;
  score: number;
  tier: PalaceScore['tier'];
  definition: string;
  cards: DetailConditionCard[];
}

export interface DetailedReport {
  isPartialDueToUnknownHour: boolean;
  part1Overview: {
    thienBanBreakdown: Array<{ label: string; value: string; explanation: string }>;
    palaceScorecard: PalaceScore[];
    ageCompatibility: {
      tamHop: string[];
      lucHop: string;
      tuHanhXung: string[];
    };
    cachCucList: CachCucItem[];
  };
  palaceChapters: PalaceChapter[]; // PHẦN 2..13
  part14Annual: {
    available: boolean;
    targetYear?: number;
    yearCanChi?: string;
    nominalAge?: number;
    yearTheme: string;
    summary: string;
    daiVanText: string;
    tieuVanText: string;
    luuTuHoaText: string;
    monthlyHighlights: Array<{ month: number; palaceName: string; chiName: string }>;
    shouldDo: string[];
    shouldAvoid: string[];
  };
}

const PALACE_DEFINITIONS: Record<string, string> = {
  MENH: 'Cung Mệnh là trung tâm của toàn bộ lá số, phản ánh bản chất cốt lõi, khí chất, tư duy, ngoại hình và định hướng cuộc đời.',
  PHU_MAU: 'Cung Phụ Mẫu phản ánh mối duyên, sự tương tác, nền tảng gia phong và mức độ nâng đỡ từ cha mẹ, cấp trên hoặc bậc tiền bối.',
  PHUC_DUC: 'Cung Phúc Đức thể hiện đời sống tinh thần, phúc phần dòng họ, khả năng giữ tâm an và sự che chở vô hình trong những bước ngoặt.',
  DIEN_TRACH: 'Cung Điền Trạch phản ánh duyên với bất động sản, nhà cửa, không gian sống, tài sản tích lũy cố định và sự ổn định gia đạo.',
  QUAN_LOC: 'Cung Quan Lộc phản ánh con đường sự nghiệp, phong cách làm việc, vị thế chuyên môn, khả năng thăng tiến và uy tín nghề nghiệp.',
  NO_BOC: 'Cung Nô Bộc phản ánh mạng lưới bạn bè, đồng nghiệp, cộng sự, khách hàng và chất lượng các mối quan hệ hợp tác xã hội.',
  THIEN_DI: 'Cung Thiên Di phản ánh khả năng thích nghi với môi trường bên ngoài, cơ hội đi xa, xuất ngoại, giao tế và hình ảnh trong mắt người khác.',
  TAT_ACH: 'Cung Tật Ách phản ánh nền tảng thể chất, sức đề kháng, những điểm cần lưu tâm về sức khỏe và cách vượt qua biến cố.',
  TAI_BACH: 'Cung Tài Bạch phản ánh năng lực kiếm tiền, phương thức tạo thu nhập, khả năng quản lý dòng tiền và tích lũy tài chính.',
  TU_TUC: 'Cung Tử Tức phản ánh mối duyên con cái, cách nuôi dạy thế hệ sau cũng như các dự án tâm huyết, học trò hoặc cộng sự kế thừa.',
  PHU_THE: 'Cung Phu Thê phản ánh xu hướng tình cảm, tiêu chuẩn chọn bạn đời, đời sống hôn nhân và cách hai người đồng hành lâu dài.',
  HUYNH_DE: 'Cung Huynh Đệ phản ánh mối quan hệ với anh chị em ruột thịt, bạn bè thân thiết ngang hàng và khả năng tương trợ.',
};

const STAR_LORE: Record<string, string> = {
  TU_VI: 'Tử Vi thuộc hành Thổ, là Đế tinh chủ về uy quyền, năng lực tổ chức, lòng tự trọng và khả năng dẫn dắt tập thể.',
  THIEN_CO: 'Thiên Cơ thuộc hành Mộc, là sao Trí tuệ chủ về mưu lược, sự linh hoạt, phân tích sắc bén và khả năng xoay chuyển tình thế.',
  THAI_DUONG: 'Thái Dương thuộc hành Hỏa, biểu tượng của ánh sáng và danh tiếng, chủ về sự minh bạch, nhiệt huyết và tinh thần cống hiến.',
  VU_KHUC: 'Vũ Khúc thuộc hành Kim, là Tài tinh thực tế, chủ về kỷ luật, sự quyết đoán và năng lực tạo dựng thành quả vật chất.',
  THIEN_DONG: 'Thiên Đồng thuộc hành Thủy, là Phúc tinh chủ về sự ôn hòa, giàu cảm xúc, khả năng dung hòa và tìm thấy niềm vui sống.',
  LIEM_TRINH: 'Liêm Trinh thuộc hành Hỏa, chủ về nguyên tắc, cá tính mạnh, tinh thần trách nhiệm và sự sắc sảo trong xử lý công việc.',
  THIEN_PHU: 'Thiên Phủ thuộc hành Thổ, là Kho tinh chủ về sự điềm đạm, tích lũy bền vững, trọng chữ tín và bảo toàn thành quả.',
  THAI_AM: 'Thái Âm thuộc hành Thủy, là Phú tinh chủ về sự tinh tế, nội tâm sâu sắc, khả năng quan sát và tích lũy tài sản dài hạn.',
  THAM_LANG: 'Tham Lang thuộc hành Thủy, chủ về khát vọng trải nghiệm, sức hút giao tiếp, đa tài và nhạy bén với cơ hội mới.',
  CU_MON: 'Cự Môn thuộc hành Thủy, chủ về ngôn ngữ, lập luận, phản biện sắc sảo và năng lực nghiên cứu chuyên sâu.',
  THIEN_TUONG: 'Thiên Tướng thuộc hành Thủy, là Ấn tinh chủ về sự chuẩn mực, công bằng, trọng nghĩa khí và vai trò điều phối.',
  THIEN_LUONG: 'Thiên Lương thuộc hành Mộc, là Ấm tinh chủ về tinh thần hướng thiện, che chở, điềm tĩnh và kinh nghiệm sống.',
  THAT_SAT: 'Thất Sát thuộc hành Kim, là Tướng tinh chủ về ý chí độc lập, dứt khoát, bản lĩnh tiên phong trước thử thách.',
  PHA_QUAN: 'Phá Quân thuộc hành Thủy, chủ về sự đột phá, cải cách, sẵn sàng phá bỏ lối mòn để tái thiết cái mới.',
};

const BRIGHTNESS_SCORE: Record<StarBrightness, number> = {
  MIEU: 16,
  VUONG: 12,
  DAC: 8,
  BINH: 2,
  HAM: -8,
};

const BRIGHTNESS_LABEL: Record<StarBrightness, string> = {
  MIEU: 'Miếu địa',
  VUONG: 'Vượng địa',
  DAC: 'Đắc địa',
  BINH: 'Bình hòa',
  HAM: 'Hãm địa',
};

function scorePalace(palace: PalaceData): { score: number; tier: PalaceScore['tier'] } {
  let score = 62;
  const majors = palace.stars.filter((s) => s.category === 'CHINH_TINH');
  for (const m of majors) {
    if (m.brightness) score += BRIGHTNESS_SCORE[m.brightness];
  }
  for (const s of palace.stars) {
    if (s.group === 'LUC_CAT' || s.code === 'LOC_TON' || s.code === 'THIEN_MA') score += 4;
    if (s.group === 'LUC_SAT') score -= 4;
    if (s.tuHoa === 'HOA_LOC' || s.tuHoa === 'HOA_QUYEN' || s.tuHoa === 'HOA_KHOA') score += 6;
    if (s.tuHoa === 'HOA_KY') score -= 6;
  }
  if (palace.hasTuan || palace.hasTriet) score -= 3;
  score = Math.max(25, Math.min(96, score));

  let tier: PalaceScore['tier'] = 'BÌNH HÒA';
  if (score >= 82) tier = 'RẤT TỐT';
  else if (score >= 72) tier = 'TỐT';
  else if (score >= 62) tier = 'KHÁ TỐT';
  else if (score < 50) tier = 'CẦN LƯU Ý';

  return { score, tier };
}

const MINOR_STAR_INTERPRETATIONS: Record<
  string,
  { rating: DetailConditionCard['rating']; desc: string }
> = {
  TA_PHU: {
    rating: 'TOT',
    desc: 'Tả Phụ chủ về sự trợ lực, đồng đội, người hỗ trợ đắc lực từ bên ngoài, giúp công việc trôi chảy hơn.',
  },
  HUU_BAT: {
    rating: 'TOT',
    desc: 'Hữu Bật mang lại quý nhân âm thầm, khả năng phối hợp ăn ý và sự khéo léo trong xử lý quan hệ.',
  },
  VAN_XUONG: {
    rating: 'TOT',
    desc: 'Văn Xương chủ về học vấn, bằng cấp, tư duy logic, giấy tờ minh bạch và năng lực diễn đạt.',
  },
  VAN_KHUC: {
    rating: 'TOT',
    desc: 'Văn Khúc chủ về sự tinh tế, tài hoa, khả năng ứng biến ngôn từ và cảm thụ nghệ thuật.',
  },
  THIEN_KHOI: {
    rating: 'TOT',
    desc: 'Thiên Khôi là quý nhân ban ngày, mang đến cơ hội dẫn đầu, gặp người nâng đỡ có vị thế.',
  },
  THIEN_VIET: {
    rating: 'TOT',
    desc: 'Thiên Việt là quý nhân ban đêm, giúp hóa giải khó khăn đúng lúc và mở ra cơ duyên bất ngờ.',
  },
  LOC_TON: {
    rating: 'TOT',
    desc: 'Lộc Tồn là tài tinh giữ của, chủ về tích lũy bền vững, nguồn thu ổn định và sự cẩn trọng tài chính.',
  },
  KINH_DUONG: {
    rating: 'XAU',
    desc: 'Kình Dương mang tính quyết liệt, cạnh tranh mạnh; nếu biết tiết chế sẽ thành động lực bứt phá, tránh nóng vội.',
  },
  DA_LA: {
    rating: 'XAU',
    desc: 'Đà La chủ về sự trì hoãn hoặc suy tính nhiều; nhắc nhở cần kiên nhẫn, tránh tự tạo áp lực kéo dài.',
  },
  HOA_TINH: {
    rating: 'XAU',
    desc: 'Hỏa Tinh tạo xung lực nhanh và mạnh; dễ bùng nổ sáng tạo nhưng cần kiểm soát cảm xúc nóng nảy.',
  },
  LINH_TINH: {
    rating: 'XAU',
    desc: 'Linh Tinh chủ về sự nhạy bén ngầm, dễ trăn trở nội tâm; nên giữ nhịp sinh hoạt cân bằng.',
  },
  DIA_KHONG: {
    rating: 'XAU',
    desc: 'Địa Không mang tính biến động bất ngờ, tư duy khác biệt; hợp sáng tạo nhưng cần quản trị rủi ro kỹ.',
  },
  DIA_KIEP: {
    rating: 'XAU',
    desc: 'Địa Kiếp thử thách bản lĩnh vượt biến cố; tránh đầu tư mạo hiểm thiếu dự phòng.',
  },
  THIEN_MA: {
    rating: 'TOT',
    desc: 'Thiên Mã chủ về sự dịch chuyển, năng động, đi xa lập nghiệp hoặc thay đổi môi trường để phát triển.',
  },
  DAO_HOA: {
    rating: 'TOT',
    desc: 'Đào Hoa tăng sức hút cá nhân, duyên giao tiếp xã hội và khiếu thẩm mỹ.',
  },
  HONG_LOAN: {
    rating: 'TOT',
    desc: 'Hồng Loan mang lại tin vui, duyên lành trong tình cảm và sự ấm áp trong các mối quan hệ.',
  },
  THIEN_HY: {
    rating: 'TOT',
    desc: 'Thiên Hỷ chủ về hỷ tín, tinh thần lạc quan và bầu không khí tích cực.',
  },
  CO_THAN: {
    rating: 'BINH_HOA',
    desc: 'Cô Thần thiên về tính độc lập, tự chủ và nhu cầu không gian riêng tư.',
  },
  QUA_TU: {
    rating: 'BINH_HOA',
    desc: 'Quả Tú nhắc nhở cần cởi mở chia sẻ hơn với người thân để tránh cảm giác đơn độc.',
  },
  THIEN_KHOC: {
    rating: 'XAU',
    desc: 'Thiên Khốc dễ gợi cảm xúc sâu lắng hoặc lo âu; nếu đi cùng cát tinh lại có tiếng nói thuyết phục.',
  },
  THIEN_HU: {
    rating: 'XAU',
    desc: 'Thiên Hư nhắc nhở chú ý thực chất, tránh kỳ vọng vào những điều chưa có nền tảng rõ ràng.',
  },
  LONG_TRI: {
    rating: 'TOT',
    desc: 'Long Trì chủ về sự thanh lịch, khiếu nghệ thuật và môi trường sống khang trang.',
  },
  PHUONG_CAC: {
    rating: 'TOT',
    desc: 'Phượng Các tăng vẻ trang nhã, uy tín và khả năng tiếp cận môi trường văn hóa cao.',
  },
  THAI_TUE: {
    rating: 'BINH_HOA',
    desc: 'Thái Tuế chủ về chính trực, nguyên tắc và tiếng nói có trọng lượng, nhưng dễ thẳng tính.',
  },
  BACH_HO: {
    rating: 'XAU',
    desc: 'Bạch Hổ tăng nghị lực và sự tập trung cao độ, nhưng cần chú ý giữ sức khỏe và giảm căng thẳng.',
  },
  TANG_MON: {
    rating: 'XAU',
    desc: 'Tang Môn dễ khiến tâm lý hay suy tư, lo xa; nên giữ tinh thần tích cực và chia sẻ với người tin cậy.',
  },
  TRUONG_SINH: {
    rating: 'TOT',
    desc: 'Sao Trường Sinh thuộc vòng Tràng Sinh, báo hiệu sức sống bền bỉ, khả năng khởi đầu và nuôi dưỡng lâu dài.',
  },
  DE_VUONG: {
    rating: 'TOT',
    desc: 'Sao Đế Vượng biểu thị giai đoạn sung mãn, tự tin và phát huy tối đa năng lực.',
  },
  LAM_QUAN: {
    rating: 'TOT',
    desc: 'Sao Lâm Quan chủ về sự trưởng thành, từng bước khẳng định vị thế.',
  },
};

function buildPalaceCards(palace: PalaceData, allPalaces: PalaceData[]): DetailConditionCard[] {
  const cards: DetailConditionCard[] = [];
  const majors = palace.stars.filter((s) => s.category === 'CHINH_TINH');

  if (majors.length === 0) {
    cards.push({
      title: `Cung ${palace.palaceName} Vô Chính Diệu`,
      rating: 'BINH_HOA',
      content: `Cung ${palace.palaceName} tại ${palace.canName} ${palace.chiName} không có Chính tinh tọa thủ, mang tính linh hoạt cao và chịu ảnh hưởng mạnh từ cung Xung chiếu cũng như các sao Phụ tinh hội tụ.`,
    });
  } else {
    for (const m of majors) {
      const b = m.brightness ?? 'BINH';
      const rating: DetailConditionCard['rating'] =
        b === 'MIEU' || b === 'VUONG' || b === 'DAC'
          ? 'TOT'
          : b === 'HAM'
          ? 'XAU'
          : 'BINH_HOA';
      cards.push({
        title: `${m.name} (${BRIGHTNESS_LABEL[b]}) tại ${palace.chiName}`,
        rating,
        content: `${STAR_LORE[m.code] ?? ''} Khi đóng ở trạng thái ${BRIGHTNESS_LABEL[b]} tại cung ${palace.palaceName}, sao này ${
          rating === 'TOT'
            ? 'phát huy mạnh mặt tích cực, tạo nền tảng thuận lợi và rõ nét.'
            : rating === 'XAU'
            ? 'dễ gặp áp lực hoặc phải nỗ lực gấp đôi mới đạt kết quả như ý.'
            : 'giữ mức độ cân bằng, tùy thuộc thêm vào các cát tinh và sát tinh đi kèm.'
        }`,
      });
    }
  }

  for (const s of palace.stars) {
    if (s.tuHoa) {
      cards.push({
        title: `${s.name} hóa ${TU_HOA_LABELS[s.tuHoa]}`,
        rating: s.tuHoa === 'HOA_KY' ? 'XAU' : 'TOT',
        content:
          s.tuHoa === 'HOA_LOC'
            ? `Hóa Lộc tại cung ${palace.palaceName} mang lại cơ hội hanh thông, nguồn lực dồi dào và sự thuận lợi tự nhiên.`
            : s.tuHoa === 'HOA_QUYEN'
            ? `Hóa Quyền giúp tăng tính chủ động, năng lực kiểm soát và uy tín trong lĩnh vực của cung ${palace.palaceName}.`
            : s.tuHoa === 'HOA_KHOA'
            ? `Hóa Khoa là sao giải ách, mang đến sự sáng suốt, danh tiếng tốt và quý nhân trợ giúp.`
            : `Hóa Kỵ nhắc nhở cần thận trọng về giao tiếp, giấy tờ hoặc kỳ vọng quá cao trong phương diện ${palace.palaceName.toLowerCase()}.`,
      });
    }
  }

  // Phân tích chi tiết từng Phụ tinh, Vòng sao có trong cung
  const handledMinorCodes = new Set<string>();
  for (const star of palace.stars) {
    if (star.category === 'CHINH_TINH' || handledMinorCodes.has(star.code)) continue;
    handledMinorCodes.add(star.code);
    const info = MINOR_STAR_INTERPRETATIONS[star.code];
    if (info) {
      cards.push({
        title: `Sao ${star.name} tại ${palace.palaceName}`,
        rating: info.rating,
        content: `${info.desc} Khi hiện diện tại cung ${palace.palaceName} (${palace.canName} ${palace.chiName}), sao này tác động trực tiếp đến sắc thái của phương diện ${palace.palaceName.toLowerCase()}.`,
      });
    } else {
      const groupLabel =
        star.group === 'THAI_TUE_RING'
          ? 'vòng Thái Tuế'
          : star.group === 'BAC_SI_RING'
          ? 'vòng Bác Sĩ'
          : star.group === 'TRUONG_SINH_RING'
          ? 'vòng Tràng Sinh'
          : 'hệ thống Phụ tinh';
      cards.push({
        title: `Sao ${star.name} (${groupLabel})`,
        rating: 'BINH_HOA',
        content: `${star.name} thuộc ${groupLabel} đóng tại cung ${palace.palaceName} (${palace.canName} ${palace.chiName}), góp phần điều tiết nhịp vận hành và sắc thái chi tiết cho phương diện ${palace.palaceName.toLowerCase()}.`,
      });
    }
  }

  // Tương tác Tam Hợp & Xung Chiếu
  const xungChi = mod(palace.chiIndex + 6, 12);
  const tamHop1 = mod(palace.chiIndex + 4, 12);
  const tamHop2 = mod(palace.chiIndex + 8, 12);
  const xungPalace = allPalaces.find((p) => p.chiIndex === xungChi);
  const thPalaces = allPalaces.filter(
    (p) => p.chiIndex === tamHop1 || p.chiIndex === tamHop2
  );
  if (xungPalace) {
    const xungMajors = xungPalace.stars
      .filter((s) => s.category === 'CHINH_TINH')
      .map((s) => s.name);
    cards.push({
      title: `Xung chiếu từ cung ${xungPalace.palaceName} (${xungPalace.chiName})`,
      rating: 'BINH_HOA',
      content: `Cung ${palace.palaceName} đối diện trực tiếp với cung ${xungPalace.palaceName}${
        xungMajors.length > 0 ? ` (có ${xungMajors.join(', ')})` : ''
      }, đồng thời nhận tam hợp hỗ trợ từ ${thPalaces
        .map((p) => p.palaceName)
        .join(' và ')}. Điều này tạo nên thế liên kết 3 chiều giữa nội tại và hoàn cảnh.`,
    });
  }

  if (palace.hasTuan || palace.hasTriet) {
    const label = [palace.hasTuan ? 'Tuần' : null, palace.hasTriet ? 'Triệt' : null]
      .filter(Boolean)
      .join(' & ');
    cards.push({
      title: `Cung gặp ${label}`,
      rating: 'BINH_HOA',
      content: `${label} đóng tại cung ${palace.palaceName} tạo độ trễ hoặc sự chuyển hóa: nếu cung có nhiều cát tinh thì giảm bớt độ phát sớm, ngược lại nếu có sát tinh thì giúp kiềm chế bớt xung lực bất lợi.`,
    });
  }

  cards.push({
    title: `Tọa độ ${palace.canName} ${palace.chiName} · Đại vận ${palace.majorCycleStartAge}–${palace.majorCycleEndAge}`,
    rating: 'BINH_HOA',
    content: `Cung ${palace.palaceName} an tại ${palace.canName} ${palace.chiName}${
      palace.isMenh ? ' (Cung Mệnh)' : ''
    }${palace.isThan ? ' (Cung Thân)' : ''}, ứng với chu kỳ Đại vận từ ${
      palace.majorCycleStartAge
    } đến ${palace.majorCycleEndAge} tuổi.`,
  });

  return cards;
}

const ORDERED_PALACE_KEYS = [
  'MENH',
  'QUAN_LOC',
  'TAI_BACH',
  'PHU_THE',
  'THIEN_DI',
  'PHUC_DUC',
  'DIEN_TRACH',
  'TAT_ACH',
  'PHU_MAU',
  'HUYNH_DE',
  'TU_TUC',
  'NO_BOC',
] as const;

export function generateDetailedReport(chart: TuViChartResult): DetailedReport {
  const yChi = chart.yearChiIndex;
  const tamHop = [mod(yChi + 4, 12), mod(yChi + 8, 12)].map((i) => DIA_CHI[i]);
  const lucHop = DIA_CHI[mod(1 - yChi, 12)];
  const tuHanhXung = [mod(yChi + 3, 12), mod(yChi + 6, 12), mod(yChi + 9, 12)].map(
    (i) => DIA_CHI[i]
  );

  const thienBanBreakdown = [
    {
      label: 'Bản Mệnh Nạp Âm',
      value: chart.napAm.name,
      explanation: `Tuổi ${chart.yearCanName} ${chart.yearChiName} mang Nạp Âm ${chart.napAm.name}, phản ánh khí chất ngũ hành nền tảng.`,
    },
    {
      label: 'Âm Dương',
      value: chart.yinYangLabel,
      explanation: `Đại vận đi ${
        chart.majorCycleDirection === 1 ? 'thuận' : 'nghịch'
      } chiều kim đồng hồ theo quy ước ${chart.yinYangLabel}.`,
    },
    {
      label: 'Cục & Sinh Khắc',
      value: chart.cuc.name,
      explanation: chart.cucMenhRelation ?? 'Chưa xác định do thiếu giờ sinh.',
    },
    {
      label: 'Chủ Mệnh / Chủ Thân',
      value: `${chart.chuMenh ?? '—'} / ${chart.chuThan ?? '—'}`,
      explanation: 'Hai sao đại diện cho cốt lõi điều phối Mệnh và Thân trên lá số.',
    },
    {
      label: 'Thân Cư & Lai Nhân',
      value: `${chart.thanCuPalaceName ?? '—'} · Lai Nhân: ${chart.laiNhanPalaceName ?? '—'}`,
      explanation: 'Thân cư cho biết trọng tâm nửa sau cuộc đời; Lai Nhân gợi ý nguồn nhân duyên tiên thiên.',
    },
    {
      label: 'Cân Lượng Chỉ',
      value: chart.canLuong
        ? `${chart.canLuong.luong} lượng ${chart.canLuong.chi} chỉ (${chart.canLuong.rating})`
        : '—',
      explanation:
        chart.canLuong?.description ?? 'Cần giờ sinh để tính đủ Cân Xương Tính Số.',
    },
  ];

  const palaceScorecard: PalaceScore[] = [];
  const palaceChapters: PalaceChapter[] = [];

  if (chart.palaces.length > 0) {
    ORDERED_PALACE_KEYS.forEach((key, idx) => {
      const palace = chart.palaces.find((p) => p.palaceKey === key);
      if (!palace) return;
      const { score, tier } = scorePalace(palace);
      const canChi = `${palace.canName} ${palace.chiName}`;
      palaceScorecard.push({
        palaceKey: palace.palaceKey,
        palaceName: palace.palaceName,
        chiIndex: palace.chiIndex,
        canChi,
        score,
        tier,
      });
      palaceChapters.push({
        partNumber: idx + 2, // PHẦN 2..13
        palaceKey: palace.palaceKey,
        palaceName: palace.palaceName,
        canChi,
        score,
        tier,
        definition: PALACE_DEFINITIONS[palace.palaceKey] ?? '',
        cards: buildPalaceCards(palace, chart.palaces),
      });
    });
  }

  let part14Annual: DetailedReport['part14Annual'] = {
    available: false,
    yearTheme: 'Chưa xác định',
    summary: 'Cần giờ sinh và năm xem hạn để phân tích Tiểu vận & Nguyệt vận.',
    daiVanText: '—',
    tieuVanText: '—',
    luuTuHoaText: '—',
    monthlyHighlights: [],
    shouldDo: [],
    shouldAvoid: [],
  };

  if (chart.annualCycle && chart.palaces.length > 0) {
    const ac = chart.annualCycle;
    const hasLoc = ac.luuTuHoa.find((l) => l.type === 'HOA_LOC')?.starName;
    const hasKy = ac.luuTuHoa.find((l) => l.type === 'HOA_KY')?.starName;
    part14Annual = {
      available: true,
      targetYear: ac.targetYear,
      yearCanChi: `${ac.targetYearCanName} ${ac.targetYearChiName}`,
      nominalAge: ac.nominalAge,
      yearTheme: `Năm ${ac.targetYear}: Chủ động giữ nhịp & nắm bắt cơ hội`,
      summary: `Bước sang năm ${ac.targetYear} (${ac.targetYearCanName} ${ac.targetYearChiName}, ${ac.nominalAge} tuổi mụ), Đại vận đóng tại cung ${ac.daiVanPalaceName ?? '—'}, Tiểu vận lưu tại cung ${ac.tieuVanPalaceName} và Lưu Thái Tuế tại cung ${ac.targetYearChiName}.`,
      daiVanText: `Đại vận 10 năm đi qua cung ${ac.daiVanPalaceName ?? '—'} đóng vai trò khung nền định hướng tổng thể.`,
      tieuVanText: `Tiểu vận năm ${ac.targetYear} tại cung ${ac.tieuVanPalaceName} kết hợp Lưu Thái Tuế tại ${ac.targetYearChiName} kích hoạt các sự kiện nổi bật trong năm.`,
      luuTuHoaText: ac.luuTuHoa
        .map((l) => `${TU_HOA_LABELS[l.type]}: ${l.starName}`)
        .join(' · '),
      monthlyHighlights: ac.monthlyChiIndices.map((chiIdx, mIdx) => {
        const p = chart.palaces.find((item) => item.chiIndex === chiIdx);
        return {
          month: mIdx + 1,
          palaceName: p?.palaceName ?? DIA_CHI[chiIdx],
          chiName: DIA_CHI[chiIdx],
        };
      }),
      shouldDo: [
        `Tận dụng điểm sáng từ Lưu Hóa Lộc (${hasLoc ?? '—'}) để mở rộng hợp tác và nguồn thu.`,
        'Lập kế hoạch theo từng quý dựa trên bảng Nguyệt hạn 12 tháng.',
        'Giữ kỷ luật tài chính và ưu tiên các mối quan hệ tin cậy.',
      ],
      shouldAvoid: [
        `Tránh nóng vội hoặc ký kết thiếu kiểm tra ở những cung chịu ảnh hưởng của Lưu Hóa Kỵ (${hasKy ?? '—'}).`,
        'Không đầu tư dàn trải vượt quá khả năng dự phòng.',
      ],
    };
  }

  return {
    isPartialDueToUnknownHour: chart.palaces.length === 0,
    part1Overview: {
      thienBanBreakdown,
      palaceScorecard,
      ageCompatibility: { tamHop, lucHop, tuHanhXung },
      cachCucList: chart.cachCucList,
    },
    palaceChapters,
    part14Annual,
  };
}
