import { getStarGlossaryEntry } from "../data/starCatalog";
import { BRIGHTNESS_LABELS, ELEMENT_LABELS, mod } from "../tuvi/constants";
import { InterpretationSection, PalaceData, PalaceKey, StarPlacement, TuViChart } from "../tuvi/types";

function getPalaceByKey(chart: TuViChart, key: PalaceKey): PalaceData {
  return chart.palaces.find((p) => p.palaceKey === key) ?? chart.palaces[0];
}

function getOppositePalace(chart: TuViChart, chiIndex: number): PalaceData {
  return chart.palaces[mod(chiIndex + 6, 12)];
}

function getTamHopPalaces(chart: TuViChart, chiIndex: number): [PalaceData, PalaceData] {
  return [chart.palaces[mod(chiIndex + 4, 12)], chart.palaces[mod(chiIndex + 8, 12)]];
}

function formatStarWithBrightness(star: StarPlacement): string {
  const b = BRIGHTNESS_LABELS[star.brightness]?.short;
  const hua = star.tuHoaTags?.length
    ? ` [${star.tuHoaTags.map((t) => `Hóa ${t === "loc" ? "Lộc" : t === "quyen" ? "Quyền" : t === "khoa" ? "Khoa" : "Kỵ"}`).join(", ")}]`
    : "";
  return `${star.name}${b ? ` (${b})` : ""}${hua}`;
}

interface PalaceAnalysisSnapshot {
  palace: PalaceData;
  opposite: PalaceData;
  tamHop: [PalaceData, PalaceData];
  isVoChinhDieu: boolean;
  effectiveMainStars: StarPlacement[];
  catStars: StarPlacement[];
  satStars: StarPlacement[];
  tuHoaStars: StarPlacement[];
  basis: string[];
  starLabels: string[];
}

function analyzePalace(chart: TuViChart, key: PalaceKey): PalaceAnalysisSnapshot {
  const palace = getPalaceByKey(chart, key);
  const opposite = getOppositePalace(chart, palace.chiIndex);
  const tamHop = getTamHopPalaces(chart, palace.chiIndex);

  const isVoChinhDieu = palace.mainStars.length === 0;
  const effectiveMainStars = isVoChinhDieu ? opposite.mainStars : palace.mainStars;

  const catStars = palace.auxStars.filter(
    (s) => s.group === "cat_tinh" || (s.group === "tu_hoa" && s.nature === "cat")
  );
  const satStars = palace.auxStars.filter(
    (s) => s.group === "sat_tinh" || s.id === "hoa_ky"
  );
  const tuHoaStars = palace.auxStars.filter((s) => s.group === "tu_hoa");

  const basis: string[] = [];
  if (isVoChinhDieu) {
    basis.push(
      `Cung ${palace.palaceName} đóng tại ${palace.canChi} ở trạng thái Vô Chính Diệu (không có Chính tinh tọa thủ), tham chiếu bộ Chính tinh đối cung ${opposite.palaceName} (${opposite.canChi}): ${
        effectiveMainStars.map(formatStarWithBrightness).join(", ") || "Không có"
      }.`
    );
  } else {
    basis.push(
      `Cung ${palace.palaceName} đóng tại ${palace.canChi} có Chính tinh tọa thủ: ${palace.mainStars
        .map(formatStarWithBrightness)
        .join(", ")}.`
    );
  }

  if (catStars.length > 0) {
    basis.push(
      `Các Cát tinh & Tứ Hóa thuận hội tụ tại cung: ${catStars.map((s) => s.name).join(", ")}.`
    );
  }
  if (satStars.length > 0) {
    basis.push(
      `Các Sát tinh / điểm cần lưu tâm tại cung: ${satStars.map((s) => s.name).join(", ")}.`
    );
  }
  if (palace.tuanKhong || palace.trietKhong) {
    const flags = [
      palace.tuanKhong ? "Tuần Không" : null,
      palace.trietKhong ? "Triệt Không" : null,
    ].filter(Boolean);
    basis.push(
      `Cung chịu ảnh hưởng của ${flags.join(" và ")} — thường làm chậm nhịp khởi đầu hoặc đòi hỏi sự điều chỉnh kỳ vọng thực tế hơn.`
    );
  }

  const starLabels = [
    ...effectiveMainStars.map(formatStarWithBrightness),
    ...catStars.slice(0, 4).map((s) => s.name),
    ...satStars.slice(0, 3).map((s) => s.name),
  ];

  return {
    palace,
    opposite,
    tamHop,
    isVoChinhDieu,
    effectiveMainStars,
    catStars,
    satStars,
    tuHoaStars,
    basis,
    starLabels,
  };
}

function summarizeMainStarArchetypes(stars: StarPlacement[]): string {
  if (stars.length === 0) {
    return "sự linh hoạt và thích nghi cao theo môi trường xung quanh";
  }
  return stars
    .map((s) => {
      const entry = getStarGlossaryEntry(s.id);
      return entry ? `${s.name} (${entry.archetype.toLowerCase()})` : s.name;
    })
    .join(" kết hợp cùng ");
}

function collectStarStrengths(stars: StarPlacement[]): string[] {
  const res: string[] = [];
  for (const s of stars) {
    const entry = getStarGlossaryEntry(s.id);
    if (entry) res.push(`${s.name}: ${entry.strengths}`);
  }
  return res;
}

function collectStarCautions(stars: StarPlacement[]): string[] {
  const res: string[] = [];
  for (const s of stars) {
    const entry = getStarGlossaryEntry(s.id);
    if (entry) res.push(`${s.name}: ${entry.cautions}`);
  }
  return res;
}

/**
 * Bộ máy luận giải lá số 8 chuyên mục dựa trên dữ liệu đã tính toán (Rule-based Grounded Engine).
 * Nguyên tắc ngôn ngữ:
 * - Luôn dẫn chứng rõ sao, cung và trạng thái Miếu/Hãm/Tuần/Triệt.
 * - Không khẳng định định mệnh tuyệt đối, không gây hoang mang.
 * - Nhấn mạnh khả năng chiêm nghiệm và điều chỉnh chủ động của cá nhân.
 */
export function generateChartInterpretation(
  chart: TuViChart
): InterpretationSection[] {
  const menh = analyzePalace(chart, "menh");
  const than = chart.palaces[chart.thanChi];
  const quan = analyzePalace(chart, "quan_loc");
  const tai = analyzePalace(chart, "tai_bach");
  const phuThe = analyzePalace(chart, "phu_the");
  const phuc = analyzePalace(chart, "phuc_duc");
  const dien = analyzePalace(chart, "dien_trach");
  const phuMau = analyzePalace(chart, "phu_mau");
  const huynhDe = analyzePalace(chart, "huynh_de");
  const tat = analyzePalace(chart, "tat_ach");

  const incompleteDisclaimer = !chart.isComplete
    ? " Lưu ý quan trọng: Lá số hiện đang ở chế độ giờ giả định do thiếu giờ sinh xác thực, nên các nhận định dưới đây chỉ mang tính tham khảo cấu trúc."
    : "";

  // 1. Tổng quan bản mệnh
  const section1: InterpretationSection = {
    id: "tong_quan",
    order: 1,
    title: "Tổng quan bản mệnh",
    subtitle: `${chart.napAmName} • ${chart.cucName} • ${chart.yinYangLabel}`,
    summary: `Bản mệnh mang nạp âm ${chart.napAmName} (hành ${ELEMENT_LABELS[chart.banMenhElement]}), thiết lập theo ${chart.cucName}. Quan hệ ngũ hành cho thấy ${chart.menhCucRelation.toLowerCase()}, đồng thời ${chart.amDuongThuanNghichLy.toLowerCase()}. Cung Mệnh tại ${menh.palace.canChi} chịu ảnh hưởng chính từ ${summarizeMainStarArchetypes(menh.effectiveMainStars)}; về hậu vận (Cung Thân cư ${chart.thanPalaceName} tại ${than.canChi}), trọng tâm cuộc sống có xu hướng hướng mạnh về phương diện ${chart.thanPalaceName}.${incompleteDisclaimer}`,
    relatedPalaces: [
      { chiIndex: menh.palace.chiIndex, palaceName: "Mệnh", canChi: menh.palace.canChi },
      { chiIndex: than.chiIndex, palaceName: `Thân (${chart.thanPalaceName})`, canChi: than.canChi },
      { chiIndex: phuc.palace.chiIndex, palaceName: "Phúc Đức", canChi: phuc.palace.canChi },
    ],
    relatedStars: [...new Set([...menh.starLabels, `Mệnh chủ: ${chart.menhChu}`, `Thân chủ: ${chart.thanChu}`])],
    basis: [
      `Năm sinh Âm lịch ${chart.yearCanChi} — Nạp âm ${chart.napAmName}; ${chart.cucName}.`,
      `${chart.menhCucRelation}.`,
      `Cung Thân cư ${chart.thanPalaceName} (${than.canChi}) phản ánh trọng tâm rèn luyện từ giai đoạn trung niên trở đi.`,
      ...menh.basis,
    ],
    strengths: [
      ...collectStarStrengths(menh.effectiveMainStars),
      menh.catStars.length > 0
        ? `Sự hiện diện của ${menh.catStars.map((s) => s.name).join(", ")} tại cung Mệnh bổ sung nguồn lực hỗ trợ và độ bền tinh thần.`
        : "Bố cục cung Mệnh tương đối gọn, giúp dễ nhận diện trọng tâm cần phát huy.",
    ],
    cautions: [
      ...collectStarCautions(menh.effectiveMainStars),
      menh.satStars.length > 0
        ? `Tại cung Mệnh có ${menh.satStars.map((s) => s.name).join(", ")} — nên rèn thói quen kiểm soát nhịp cảm xúc và lập phương án dự phòng khi đưa ra quyết định lớn.`
        : "Cần quan sát thêm các sao hội chiếu ở Tam hợp Tài – Quan – Di để thấy bức tranh toàn diện.",
    ],
    advice: [
      `Coi đặc điểm ${chart.napAmName} và Cung Thân cư ${chart.thanPalaceName} như bản đồ tự nhận thức: ưu tiên phát huy sở trường cốt lõi thay vì chạy theo khuôn mẫu của người khác.`,
      "Mọi yếu tố tử vi đều chỉ ra xu hướng nền tảng; môi trường giáo dục, thói quen sống và lựa chọn chủ động luôn giữ vai trò quyết định.",
    ],
  };

  // 2. Tính cách và tư duy
  const section2: InterpretationSection = {
    id: "tinh_cach",
    order: 2,
    title: "Tính cách và tư duy",
    subtitle: "Phong cách suy nghĩ, phản ứng và năng lực thích nghi",
    summary: menh.isVoChinhDieu
      ? `Cung Mệnh Vô Chính Diệu mang nét tư duy uyển chuyển, nhạy với bối cảnh xung quanh và thường tiếp thu ảnh hưởng mạnh từ đối cung Thiên Di (${menh.opposite.canChi}) với ${summarizeMainStarArchetypes(menh.effectiveMainStars)}. Khi có mục tiêu rõ ràng và môi trường phù hợp, bạn dễ phát huy sự linh hoạt vượt trội.`
      : `Cấu trúc tư duy được định hình chủ yếu bởi ${summarizeMainStarArchetypes(menh.effectiveMainStars)} tại cung Mệnh (${menh.palace.canChi}), kết hợp màu sắc tinh thần từ cung Phúc Đức (${phuc.palace.canChi}). Điều này tạo nên phong cách ứng xử vừa mang dấu ấn cá nhân rõ nét vừa có chiều sâu nội tâm.`,
    relatedPalaces: [
      { chiIndex: menh.palace.chiIndex, palaceName: "Mệnh", canChi: menh.palace.canChi },
      { chiIndex: menh.opposite.chiIndex, palaceName: "Thiên Di", canChi: menh.opposite.canChi },
      { chiIndex: phuc.palace.chiIndex, palaceName: "Phúc Đức", canChi: phuc.palace.canChi },
    ],
    relatedStars: [...new Set([...menh.starLabels, ...phuc.effectiveMainStars.map(formatStarWithBrightness)])],
    basis: [
      ...menh.basis,
      `Cung Phúc Đức (${phuc.palace.canChi}) góp phần phản ánh đời sống tinh thần và cách giải tỏa áp lực.`,
    ],
    strengths: [
      ...collectStarStrengths(menh.effectiveMainStars),
      menh.palace.auxStars.some((s) => s.id === "van_xuong" || s.id === "van_khuc" || s.id === "hoa_khoa")
        ? "Có dấu ấn Văn tinh / Hóa Khoa hỗ trợ năng lực học hỏi, diễn đạt và hệ thống hóa tri thức."
        : "Có khả năng rút kinh nghiệm thực tế tốt qua từng giai đoạn trưởng thành.",
    ],
    cautions: [
      ...collectStarCautions(menh.effectiveMainStars),
      menh.isVoChinhDieu
        ? "Vì Mệnh Vô Chính Diệu nhạy với môi trường, nên chọn kỹ cộng đồng và người đồng hành để giữ vững định hướng cá nhân."
        : "Cần phân biệt giữa sự kiên định nguyên tắc và thói quen bảo thủ khi bối cảnh thay đổi.",
    ],
    advice: [
      "Duy trì thói quen ghi chép suy ngẫm định kỳ để nhận diện sớm các phản xạ cảm tính và cân bằng giữa lý trí với trực giác.",
      "Tận dụng thế mạnh tư duy tự nhiên trong học tập suốt đời và giao tiếp xây dựng.",
    ],
  };

  // 3. Công danh và sự nghiệp
  const section3: InterpretationSection = {
    id: "cong_danh",
    order: 3,
    title: "Công danh và sự nghiệp",
    subtitle: "Môi trường phát huy năng lực và phong cách làm việc",
    summary: `Cung Quan Lộc tại ${quan.palace.canChi} mang sắc thái của ${summarizeMainStarArchetypes(quan.effectiveMainStars)}. Xét trong tam hợp Mệnh – Tài – Quan, con đường nghề nghiệp của bạn thiên về ${
      quan.catStars.length >= quan.satStars.length
        ? "sự tích lũy uy tín bền vững, phát huy tốt khi có quy trình rõ ràng và cộng sự đáng tin cậy"
        : "tinh thần tự chủ, xử lý bài toán khó và bứt phá qua môi trường có tính cạnh tranh hoặc đổi mới"
    }.`,
    relatedPalaces: [
      { chiIndex: quan.palace.chiIndex, palaceName: "Quan Lộc", canChi: quan.palace.canChi },
      { chiIndex: menh.palace.chiIndex, palaceName: "Mệnh", canChi: menh.palace.canChi },
      { chiIndex: tai.palace.chiIndex, palaceName: "Tài Bạch", canChi: tai.palace.canChi },
    ],
    relatedStars: [...new Set(quan.starLabels)],
    basis: [
      ...quan.basis,
      `Tứ Hóa năm sinh: Hóa Lộc tại ${chart.tuHoaByYear.loc}, Hóa Quyền tại ${chart.tuHoaByYear.quyen}, Hóa Khoa tại ${chart.tuHoaByYear.khoa}, Hóa Kỵ tại ${chart.tuHoaByYear.ky}.`,
    ],
    strengths: [
      ...collectStarStrengths(quan.effectiveMainStars),
      quan.catStars.length > 0
        ? `Cát tinh hội tại Quan Lộc (${quan.catStars.map((s) => s.name).join(", ")}) giúp tăng độ thuận lợi trong phối hợp và nâng cao uy tín nghề nghiệp.`
        : "Sự rõ ràng về mục tiêu cá nhân giúp bạn dễ tập trung xây dựng năng lực lõi.",
    ],
    cautions: [
      ...collectStarCautions(quan.effectiveMainStars),
      quan.palace.tuanKhong || quan.palace.trietKhong
        ? "Cung Quan Lộc gặp Tuần/Triệt thường gợi ý giai đoạn đầu sự nghiệp cần thời gian thử nghiệm hoặc chuyển hướng trước khi ổn định quỹ đạo dài hạn."
        : "Nên tránh ôm đồm quá nhiều vai trò ngoài thế mạnh khi chưa có hệ thống hỗ trợ.",
    ],
    advice: [
      "Chọn môi trường làm việc phù hợp với tính chất Chính tinh cung Quan Lộc và năng lực cốt lõi, đồng thời xây dựng hồ sơ chuyên môn minh bạch.",
      "Đầu tư cho kỹ năng phối hợp đội nhóm và quản trị kỳ vọng trong các giai đoạn chuyển tiếp đại vận.",
    ],
  };

  // 4. Tài chính và tài lộc
  const section4: InterpretationSection = {
    id: "tai_chinh",
    order: 4,
    title: "Tài chính và tài lộc",
    subtitle: "Cách tạo lập nguồn thu, quản trị dòng tiền và tích lũy",
    summary: `Cung Tài Bạch tại ${tai.palace.canChi} chịu ảnh hưởng chính từ ${summarizeMainStarArchetypes(tai.effectiveMainStars)}, liên kết chặt chẽ với cung Điền Trạch (${dien.palace.canChi}) về khả năng tích sản. Xu hướng tài chính nhấn mạnh ${
      tai.palace.auxStars.some((s) => s.id === "loc_ton" || s.id === "hoa_loc")
        ? "khả năng tạo dòng thu và duy trì nguồn dự phòng tích cực nếu kỷ luật chi tiêu"
        : "tầm quan trọng của quản trị rủi ro, xây dựng nguồn thu gắn liền với chuyên môn và tích lũy đều đặn"
    }.`,
    relatedPalaces: [
      { chiIndex: tai.palace.chiIndex, palaceName: "Tài Bạch", canChi: tai.palace.canChi },
      { chiIndex: dien.palace.chiIndex, palaceName: "Điền Trạch", canChi: dien.palace.canChi },
    ],
    relatedStars: [...new Set([...tai.starLabels, ...dien.effectiveMainStars.map(formatStarWithBrightness)])],
    basis: [
      ...tai.basis,
      `Cung Điền Trạch (${dien.palace.canChi}) bổ sung góc nhìn về năng lực tích lũy tài sản dài hạn.`,
    ],
    strengths: [
      ...collectStarStrengths(tai.effectiveMainStars),
      tai.catStars.length > 0
        ? `Có các yếu tố hỗ trợ tài vận (${tai.catStars.map((s) => s.name).join(", ")}) giúp tăng độ linh hoạt khi mở rộng nguồn thu.`
        : "Khả năng quản lý tài chính sẽ cải thiện rõ rệt khi áp dụng nguyên tắc ngân sách minh bạch.",
    ],
    cautions: [
      ...collectStarCautions(tai.effectiveMainStars),
      tai.satStars.length > 0
        ? `Cung Tài Bạch có ${tai.satStars.map((s) => s.name).join(", ")} — cần đặc biệt thận trọng với các khoản đầu tư mạo hiểm, vay mượn thiếu ràng buộc hoặc chi tiêu cảm hứng.`
        : "Cần cân bằng giữa mục tiêu tăng trưởng thu nhập và quỹ dự phòng an toàn.",
    ],
    advice: [
      "Phân tách rõ quỹ chi tiêu thiết yếu, quỹ dự phòng và khoản đầu tư dài hạn; tránh quyết định tài chính lớn khi đang chịu áp lực tâm lý.",
      "Ưu tiên nâng cao năng lực tạo giá trị bền vững thay vì tìm kiếm lợi nhuận ngắn hạn thiếu kiểm chứng.",
    ],
  };

  // 5. Tình duyên và hôn nhân
  const section5: InterpretationSection = {
    id: "tinh_duyen",
    order: 5,
    title: "Tình duyên và hôn nhân",
    subtitle: "Kỳ vọng trong gắn kết, đối thoại và xây dựng đồng hành",
    summary: `Cung Phu Thê tại ${phuThe.palace.canChi} mang dấu ấn của ${summarizeMainStarArchetypes(phuThe.effectiveMainStars)}. Trong các mối quan hệ thân mật, bạn thường đề cao ${
      phuThe.catStars.length > 0
        ? "sự đồng điệu về giá trị sống, tinh thần tôn trọng và khả năng đồng hành lâu dài"
        : "sự chân thành, rõ ràng trong cam kết và không gian phát triển riêng của mỗi người"
    }.`,
    relatedPalaces: [
      { chiIndex: phuThe.palace.chiIndex, palaceName: "Phu Thê", canChi: phuThe.palace.canChi },
      { chiIndex: phuc.palace.chiIndex, palaceName: "Phúc Đức", canChi: phuc.palace.canChi },
    ],
    relatedStars: [...new Set(phuThe.starLabels)],
    basis: [
      ...phuThe.basis,
      `Tam hợp Phu Thê – Phúc Đức – Thiên Di phản ánh cách hai người giao tiếp và thích nghi trong đời sống chung.`,
    ],
    strengths: [
      ...collectStarStrengths(phuThe.effectiveMainStars),
      phuThe.palace.auxStars.some((s) => s.id === "hong_loan" || s.id === "thien_hy" || s.id === "dao_hoa")
        ? "Có sắc thái Đào Hồng Hỷ mang lại sức hút cảm xúc và sự ấm áp trong đời sống tình cảm."
        : "Thiên về sự chín chắn và chiều sâu bền vững trong việc lựa chọn bạn đời.",
    ],
    cautions: [
      ...collectStarCautions(phuThe.effectiveMainStars),
      phuThe.satStars.length > 0 || phuThe.palace.auxStars.some((s) => s.id === "co_than" || s.id === "qua_tu")
        ? "Sự hiện diện của sát tinh hoặc Cô/Quả gợi ý hai bên nên chú trọng lắng nghe chủ động, tránh giữ im lặng kéo dài hoặc tranh luận lúc nóng giận."
        : "Nên tránh đặt kỳ vọng ngầm mà không trao đổi thẳng thắn với đối phương.",
    ],
    advice: [
      "Xây dựng thói quen đối thoại cởi mở về tài chính, thời gian và mục tiêu chung ngay từ sớm.",
      "Tôn trọng nhịp độ khác biệt của nhau thay vì cố gắng thay đổi đối phương theo khuôn mẫu cứng nhắc.",
    ],
  };

  // 6. Gia đình và các mối quan hệ
  const section6: InterpretationSection = {
    id: "gia_dinh",
    order: 6,
    title: "Gia đình và các mối quan hệ",
    subtitle: "Gắn kết huyết thống, không gian sống và mạng lưới xã hội",
    summary: `Bức tranh gia đạo được quan sát qua trục Phụ Mẫu (${phuMau.palace.canChi}), Huynh Đệ (${huynhDe.palace.canChi}) và Điền Trạch (${dien.palace.canChi}). Dấu ấn chính tại cung Phụ Mẫu là ${summarizeMainStarArchetypes(phuMau.effectiveMainStars)} và cung Điền Trạch là ${summarizeMainStarArchetypes(dien.effectiveMainStars)}, cho thấy nền tảng gia đình và tổ ấm có ảnh hưởng đáng kể đến cảm giác an yên của bạn.`,
    relatedPalaces: [
      { chiIndex: phuMau.palace.chiIndex, palaceName: "Phụ Mẫu", canChi: phuMau.palace.canChi },
      { chiIndex: huynhDe.palace.chiIndex, palaceName: "Huynh Đệ", canChi: huynhDe.palace.canChi },
      { chiIndex: dien.palace.chiIndex, palaceName: "Điền Trạch", canChi: dien.palace.canChi },
    ],
    relatedStars: [
      ...new Set([
        ...phuMau.effectiveMainStars.map(formatStarWithBrightness),
        ...dien.effectiveMainStars.map(formatStarWithBrightness),
        ...huynhDe.effectiveMainStars.map(formatStarWithBrightness),
      ]),
    ],
    basis: [
      ...phuMau.basis.slice(0, 2),
      ...dien.basis.slice(0, 2),
      `Cung Huynh Đệ (${huynhDe.palace.canChi}) phản ánh thêm sự tương tác với anh chị em và những người cộng sự thân cận.`,
    ],
    strengths: [
      "Nhận thức rõ giá trị của sự ổn định gia đình giúp bạn có điểm tựa tinh thần vững vàng hơn.",
      ...collectStarStrengths(dien.effectiveMainStars).slice(0, 2),
    ],
    cautions: [
      "Khác biệt thế hệ hoặc phong cách sống giữa các thành viên đôi khi dễ tạo hiểu lầm nếu thiếu thời gian trò chuyện chất lượng.",
      "Trong quan hệ xã hội rộng hơn (cung Nô Bộc), nên duy trì ranh giới lành mạnh và minh bạch lợi ích.",
    ],
    advice: [
      "Dành thời gian chủ động chăm sóc không gian sống và duy trì các cuộc trò chuyện ấm áp, không phán xét với người thân.",
      "Chọn lọc mối quan hệ xã hội dựa trên sự tin cậy dài hạn thay vì số lượng.",
    ],
  };

  // 7. Sức khỏe
  const section7: InterpretationSection = {
    id: "suc_khoe",
    order: 7,
    title: "Sức khỏe",
    subtitle: "Xu hướng thể chất – tinh thần và thói quen chăm sóc chủ động",
    summary: `Cung Tật Ách tại ${tat.palace.canChi} mang tính chất của ${summarizeMainStarArchetypes(tat.effectiveMainStars)}, kết hợp yếu tố ngũ hành bản mệnh (${ELEMENT_LABELS[chart.banMenhElement]}). Trong tử vi hiện đại, cung Tật Ách được đọc như lời nhắc sớm về nhịp sinh học, cách quản trị căng thẳng và thói quen phòng ngừa hơn là chẩn đoán y khoa.`,
    relatedPalaces: [
      { chiIndex: tat.palace.chiIndex, palaceName: "Tật Ách", canChi: tat.palace.canChi },
      { chiIndex: menh.palace.chiIndex, palaceName: "Mệnh", canChi: menh.palace.canChi },
    ],
    relatedStars: [...new Set(tat.starLabels)],
    basis: [
      ...tat.basis,
      `Ngũ hành bản mệnh hành ${ELEMENT_LABELS[chart.banMenhElement]} cần được cân bằng qua chế độ dinh dưỡng, vận động và giấc ngủ điều độ.`,
    ],
    strengths: [
      tat.catStars.length > 0
        ? `Cung Tật Ách có Cát tinh hỗ trợ (${tat.catStars.map((s) => s.name).join(", ")}) — thường gắn với khả năng phục hồi tốt khi chăm sóc đúng cách.`
        : "Ý thức theo dõi cơ thể định kỳ giúp kiểm soát tốt các tín hiệu mệt mỏi từ sớm.",
    ],
    cautions: [
      tat.satStars.length > 0
        ? `Cung Tật Ách có ${tat.satStars.map((s) => s.name).join(", ")} — nên chú ý tránh làm việc quá sức, giảm stress kéo dài và duy trì lịch khám sức khỏe định kỳ.`
        : "Không nên chủ quan với giấc ngủ, tư thế làm việc và nhịp vận động hàng ngày.",
      "Lưu ý quan trọng: Thông tin tử vi không thay thế chẩn đoán hay tư vấn của bác sĩ chuyên khoa.",
    ],
    advice: [
      "Duy trì kiểm tra sức khỏe định kỳ 6–12 tháng/lần và xây dựng thói quen vận động phù hợp với thể trạng thực tế.",
      "Quan tâm đồng thời cả sức khỏe tinh thần (giấc ngủ, quản trị áp lực công việc) lẫn thể chất.",
    ],
  };

  // 8. Xu hướng vận trình theo từng giai đoạn
  const orderedDaiVan = [...chart.palaces].sort(
    (a, b) => a.daiVanStartAge - b.daiVanStartAge
  );
  const currentDv = chart.annualCycle.daiVan;
  const earlyDv = orderedDaiVan.slice(0, 3);
  const midDv = orderedDaiVan.slice(3, 6);

  const section8: InterpretationSection = {
    id: "van_trinh",
    order: 8,
    title: "Xu hướng vận trình theo từng giai đoạn",
    subtitle: `Đại vận khởi từ ${chart.cucNumber} tuổi, đi theo chiều ${chart.daiVanDirection === "thuan" ? "Thuận" : "Nghịch"}`,
    summary: `Chu kỳ Đại vận 10 năm khởi từ cung Mệnh ở tuổi ${chart.cucNumber} (tuổi mụ), dịch chuyển theo chiều ${
      chart.daiVanDirection === "thuan" ? "thuận chiều kim đồng hồ" : "ngược chiều kim đồng hồ"
    }. ${
      currentDv
        ? `Ở năm ${chart.annualCycle.targetYear} (${chart.annualCycle.lunarAge} tuổi mụ), bạn đang nằm trong Đại vận ${currentDv.startAge}–${currentDv.endAge} tuổi tại cung ${currentDv.palaceName} (${currentDv.canChi}).`
        : "Bạn có thể chọn năm xem cụ thể để đối chiếu Đại vận, Tiểu vận và Lưu niên tương ứng."
    }`,
    relatedPalaces: orderedDaiVan.slice(0, 6).map((p) => ({
      chiIndex: p.chiIndex,
      palaceName: `${p.palaceName} (${p.daiVanStartAge}–${p.daiVanEndAge}t)`,
      canChi: p.canChi,
    })),
    relatedStars: currentDv
      ? chart.palaces[currentDv.palaceChi].mainStars.map(formatStarWithBrightness)
      : menh.effectiveMainStars.map(formatStarWithBrightness),
    basis: [
      `Chiều Đại vận: ${chart.yinYangLabel} -> đi ${chart.daiVanDirection === "thuan" ? "Thuận" : "Nghịch"}, khởi tuổi ${chart.cucNumber} theo ${chart.cucName}.`,
      `Giai đoạn nền tảng (${earlyDv[0].daiVanStartAge}–${earlyDv[2].daiVanEndAge} tuổi): đi qua các cung ${earlyDv.map((p) => `${p.palaceName} (${p.daiVanStartAge}–${p.daiVanEndAge}t)`).join(" → ")}.`,
      `Giai đoạn trung niên (${midDv[0].daiVanStartAge}–${midDv[2].daiVanEndAge} tuổi): đi qua các cung ${midDv.map((p) => `${p.palaceName} (${p.daiVanStartAge}–${p.daiVanEndAge}t)`).join(" → ")}.`,
    ],
    strengths: [
      "Nắm rõ chu kỳ 10 năm giúp bạn phân bổ mục tiêu học tập, sự nghiệp và tài chính sát thực tế hơn thay vì vội vàng.",
      `Cung Thân cư ${chart.thanPalaceName} đóng vai trò kim chỉ nam rõ nét cho nửa sau hành trình phát triển.`,
    ],
    cautions: [
      "Tránh đánh đồng một năm nhiều biến động (Lưu niên/Tiểu vận) với cả một Đại vận 10 năm; luôn xem Đại vận làm bối cảnh lớn trước khi đọc từng năm.",
      "Những giai đoạn chuyển giao giữa hai Đại vận thường đi kèm thay đổi nhận thức hoặc môi trường, cần chuẩn bị tâm thế linh hoạt.",
    ],
    advice: [
      "Sử dụng mục Vận trình theo năm để theo dõi chi tiết sự kết hợp giữa Đại vận, Tiểu vận và Lưu niên cho từng mốc kế hoạch cụ thể.",
      "Đặt mục tiêu dài hạn theo khung 5–10 năm nhưng đánh giá và điều chỉnh kế hoạch hành động hàng năm.",
    ],
  };

  return [
    section1,
    section2,
    section3,
    section4,
    section5,
    section6,
    section7,
    section8,
  ];
}
