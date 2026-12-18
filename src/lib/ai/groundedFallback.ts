import { STAR_GLOSSARY } from "../data/starCatalog";
import { generateAnnualFortuneReport } from "../interpretation/annual";
import { generateChartInterpretation } from "../interpretation/generator";
import { BRIGHTNESS_LABELS, mod } from "../tuvi/constants";
import { PalaceKey, TuViChart } from "../tuvi/types";
import { AiAssistantRequest, AiAssistantResponse, AIProvider } from "./types";

function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

const PALACE_KEYWORDS: { key: PalaceKey; patterns: string[] }[] = [
  { key: "menh", patterns: ["cung menh", "ban menh", "tinh cach", "ban than"] },
  { key: "quan_loc", patterns: ["quan loc", "cong danh", "su nghiep", "cong viec", "nghe nghiep"] },
  { key: "tai_bach", patterns: ["tai bach", "tai chinh", "tai loc", "tien bac", "kiem tien"] },
  { key: "phu_the", patterns: ["phu the", "tinh duyen", "hon nhan", "vo chong", "nguoi yeu", "tinh cam"] },
  { key: "phuc_duc", patterns: ["phuc duc", "tinh than", "tam ly", "dong ho"] },
  { key: "dien_trach", patterns: ["dien trach", "nha cua", "bat dong san", "to am"] },
  { key: "tat_ach", patterns: ["tat ach", "suc khoe", "benh tat", "the chat"] },
  { key: "phu_mau", patterns: ["phu mau", "cha me", "bo me", "gia dinh"] },
  { key: "huynh_de", patterns: ["huynh de", "anh chi em"] },
  { key: "tu_tuc", patterns: ["tu tuc", "con cai"] },
  { key: "no_boc", patterns: ["no boc", "ban be", "dong nghiep", "quan he xa hoi"] },
  { key: "thien_di", patterns: ["thien di", "xuat hanh", "ra ngoai", "moi truong"] },
];

/**
 * Bộ Trợ lý luận giải dựa trực tiếp trên dữ liệu lá số thật (Grounded Rule-Based Assistant).
 * Hoạt động ngay cả khi chưa cấu hình GEMINI_API_KEY, tuyệt đối không bịa vị trí sao.
 */
export class GroundedChartAssistant implements AIProvider {
  readonly name = "menh-ban-grounded-engine";

  isAvailable(): boolean {
    return true;
  }

  async answer(request: AiAssistantRequest): Promise<AiAssistantResponse> {
    const { chart, question } = request;
    const q = normalizeVi(question);
    const facts: string[] = [];

    // 1. Kiểm tra nếu người dùng hỏi về một ngôi sao cụ thể
    for (const entry of Object.values(STAR_GLOSSARY)) {
      const normalizedStarName = normalizeVi(entry.name);
      if (q.includes(normalizedStarName)) {
        const foundPalace = chart.palaces.find(
          (p) =>
            p.mainStars.some((s) => s.id === entry.id) ||
            p.auxStars.some((s) => s.id === entry.id)
        );

        if (foundPalace) {
          const starObj =
            foundPalace.mainStars.find((s) => s.id === entry.id) ??
            foundPalace.auxStars.find((s) => s.id === entry.id);
          const brightText =
            starObj && starObj.brightness !== "khong_xet"
              ? ` ở trạng thái **${BRIGHTNESS_LABELS[starObj.brightness].full}**`
              : "";
          facts.push(`Sao ${entry.name} tại cung ${foundPalace.palaceName} (${foundPalace.canChi})`);

          return {
            provider: this.name,
            groundedFactsUsed: facts,
            answer: [
              `### Sao ${entry.name} trên lá số của bạn`,
              `- **Vị trí tính toán:** Cung **${foundPalace.palaceName}** (${foundPalace.canChi})${brightText}.`,
              `- **Nhóm sao & bản chất:** ${entry.category} — ${entry.archetype}.`,
              `- **Ý nghĩa dễ hiểu:** ${entry.plainMeaning}`,
              `- **Điểm tích cực:** ${entry.strengths}`,
              `- **Khía cạnh cần lưu tâm:** ${entry.cautions}`,
              "",
              `> *Ghi chú:* Khi đọc sao **${entry.name}** tại cung **${foundPalace.palaceName}**, bạn nên xem thêm các sao đi cùng (${[...foundPalace.mainStars, ...foundPalace.auxStars.slice(0, 4)].map((s) => s.name).join(", ")}) để hiểu bối cảnh đầy đủ.`,
            ].join("\n"),
          };
        }
      }
    }

    // 2. Kiểm tra nếu hỏi về Đại vận / Tiểu vận / Lưu niên / Năm nay
    if (
      q.includes("dai van") ||
      q.includes("tieu van") ||
      q.includes("tieu han") ||
      q.includes("luu nien") ||
      q.includes("nam nay") ||
      q.includes("van trinh")
    ) {
      const yearMatch = question.match(/\b(19\d{2}|20\d{2})\b/);
      const targetYear = yearMatch ? Number(yearMatch[1]) : chart.annualCycle.targetYear;
      const report = generateAnnualFortuneReport(chart, targetYear);
      const { daiVan, tieuVan, luuNien } = report.cycle;

      facts.push(
        `Năm ${targetYear} (${report.targetYearCanChi})`,
        `Tiểu vận: ${tieuVan.chiName} (${tieuVan.palaceName})`,
        `Lưu niên: ${luuNien.chiName} (${luuNien.palaceName})`
      );

      return {
        provider: this.name,
        groundedFactsUsed: facts,
        answer: [
          `### Vận trình năm ${targetYear} (${report.targetYearCanChi} — ${report.lunarAge} tuổi mụ)`,
          "Hệ thống phân tách rõ 3 lớp vận trình trên lá số của bạn:",
          `1. **Đại vận (khung 10 năm):** ${
            daiVan
              ? `Giai đoạn ${daiVan.startAge}–${daiVan.endAge} tuổi tại cung **${daiVan.palaceName}** (${daiVan.canChi}).`
              : "Ngoài dải tuổi Đại vận tiêu chuẩn."
          }`,
          `2. **Tiểu vận / Tiểu hạn (1 năm):** Đóng tại cung **${tieuVan.chiName}** (cung **${tieuVan.palaceName}** gốc, chiều ${tieuVan.direction === "thuan" ? "Thuận" : "Nghịch"}).`,
          `3. **Lưu niên Thái Tuế (năm xem):** Đóng tại cung **${luuNien.chiName}** (cung **${luuNien.palaceName}** gốc), với Lưu Tứ Hóa kích hoạt: Hóa Lộc (**${luuNien.tuHoa.loc}**), Hóa Quyền (**${luuNien.tuHoa.quyen}**), Hóa Khoa (**${luuNien.tuHoa.khoa}**), Hóa Kỵ (**${luuNien.tuHoa.ky}**).`,
          "",
          report.sections[0].content,
        ].join("\n"),
      };
    }

    // 3. Kiểm tra nếu hỏi về thuật ngữ (Tuần Triệt, Tứ Hóa, Cục, Vô Chính Diệu, Cung Thân)
    if (q.includes("tuan") || q.includes("triet")) {
      const tuanPalaces = chart.tuanChiPair.map((c) => chart.palaces[c]);
      const trietPalaces = chart.trietChiPair.map((c) => chart.palaces[c]);
      facts.push("Tuần Không", "Triệt Không");
      return {
        provider: this.name,
        groundedFactsUsed: facts,
        answer: [
          `### Tuần Không & Triệt Không trên lá số của bạn`,
          `- **Tuần Trung Không Vong** đóng giữa hai cung: **${tuanPalaces[0].palaceName} (${tuanPalaces[0].canChi})** và **${tuanPalaces[1].palaceName} (${tuanPalaces[1].canChi})**.`,
          `- **Triệt Lộ Không Vong** đóng giữa hai cung: **${trietPalaces[0].palaceName} (${trietPalaces[0].canChi})** và **${trietPalaces[1].palaceName} (${trietPalaces[1].canChi})**.`,
          "",
          "**Giải thích dễ hiểu:** Tuần và Triệt không phải 'sao xấu tuyệt đối'. Chúng đóng vai trò như 'bộ giảm tốc' hoặc 'lớp lọc': có thể làm giai đoạn đầu ở cung đó chậm nhịp hơn một chút, nhưng đồng thời cũng giúp tiết chế bớt sự gay gắt của sát tinh nếu có sát tinh đóng cùng cung.",
        ].join("\n"),
      };
    }

    if (q.includes("tu hoa")) {
      facts.push("Tứ Hóa năm sinh");
      return {
        provider: this.name,
        groundedFactsUsed: facts,
        answer: [
          `### Bộ Tứ Hóa năm ${chart.yearCanChi} trên lá số của bạn`,
          `- **Hóa Lộc** đi cùng **${chart.tuHoaByYear.loc}**: gợi mở sự thuận lợi, cảm hứng và nguồn lực.`,
          `- **Hóa Quyền** đi cùng **${chart.tuHoaByYear.quyen}**: nhấn mạnh tinh thần chủ động, trách nhiệm và vị thế.`,
          `- **Hóa Khoa** đi cùng **${chart.tuHoaByYear.khoa}**: hỗ trợ học vấn, uy tín và cách giải quyết ôn hòa.`,
          `- **Hóa Kỵ** đi cùng **${chart.tuHoaByYear.ky}**: điểm bạn thường dồn nhiều tâm tư nhất — nên cẩn trọng, minh bạch và kiên nhẫn hơn.`,
        ].join("\n"),
      };
    }

    if (q.includes("cung than") || q.includes("than cu")) {
      const thanPalace = chart.palaces[chart.thanChi];
      facts.push(`Cung Thân cư ${chart.thanPalaceName}`);
      return {
        provider: this.name,
        groundedFactsUsed: facts,
        answer: [
          `### Cung Thân trên lá số của bạn`,
          `- **Vị trí:** Cung Thân đồng cung với **${chart.thanPalaceName}** tại **${thanPalace.canChi}**.`,
          `- **Chính tinh tại đây:** ${thanPalace.mainStars.map((s) => s.name).join(", ") || "Vô Chính Diệu (tham chiếu đối cung)"}.`,
          "",
          "**Ý nghĩa dễ hiểu:** Nếu Cung Mệnh phản ánh nền tảng tính cách ban đầu thì Cung Thân cho thấy trọng tâm giá trị và xu hướng hành động rõ nét hơn từ giai đoạn trưởng thành – trung niên trở đi. Thân cư **" +
            chart.thanPalaceName +
            "** gợi ý bạn thường đầu tư nhiều tâm huyết và tìm thấy ý nghĩa lớn qua khía cạnh **" +
            chart.thanPalaceName +
            "**.",
        ].join("\n"),
      };
    }

    // 4. Kiểm tra nếu người dùng hỏi về một trong 12 Cung hoặc chủ đề (công danh, tài lộc, tình duyên, sức khỏe...)
    for (const item of PALACE_KEYWORDS) {
      if (item.patterns.some((p) => q.includes(p))) {
        const palace = chart.palaces.find((p) => p.palaceKey === item.key)!;
        const opposite = chart.palaces[mod(palace.chiIndex + 6, 12)];
        const sections = generateChartInterpretation(chart);

        const sectionMap: Partial<Record<PalaceKey, string>> = {
          menh: "tinh_cach",
          quan_loc: "cong_danh",
          tai_bach: "tai_chinh",
          phu_the: "tinh_duyen",
          phu_mau: "gia_dinh",
          huynh_de: "gia_dinh",
          dien_trach: "gia_dinh",
          tat_ach: "suc_khoe",
        };
        const matchedSection = sections.find((s) => s.id === sectionMap[item.key]);

        const mainList =
          palace.mainStars.length > 0
            ? palace.mainStars
                .map((s) => `${s.name} (${BRIGHTNESS_LABELS[s.brightness].short})`)
                .join(", ")
            : `Vô Chính Diệu (tham chiếu đối cung ${opposite.palaceName}: ${
                opposite.mainStars.map((s) => s.name).join(", ") || "không có"
              })`;
        const keyAux = palace.auxStars
          .filter((s) => s.group === "cat_tinh" || s.group === "sat_tinh" || s.group === "tu_hoa")
          .map((s) => s.name);

        facts.push(`Cung ${palace.palaceName} (${palace.canChi})`);

        return {
          provider: this.name,
          groundedFactsUsed: facts,
          answer: [
            `### Phân tích cung ${palace.palaceName} (${palace.canChi})`,
            `- **Chính tinh:** ${mainList}.`,
            `- **Phụ tinh đáng chú ý:** ${keyAux.join(", ") || "Không tập trung nhiều cát/sát tinh lớn"}.`,
            palace.tuanKhong || palace.trietKhong
              ? `- **Không vong:** Có ${[palace.tuanKhong ? "Tuần" : null, palace.trietKhong ? "Triệt" : null].filter(Boolean).join(" & ")} tác động.`
              : "",
            "",
            matchedSection
              ? matchedSection.summary
              : `Cung ${palace.palaceName} trên lá số của bạn nằm trong Đại vận ${palace.daiVanStartAge}–${palace.daiVanEndAge} tuổi. Bạn có thể bấm trực tiếp vào cung này trên Mệnh Bàn để quan sát bộ 3 cung Tam Phương Tứ Chính hội chiếu.`,
            matchedSection ? `\n**Gợi ý tham khảo:** ${matchedSection.advice[0]}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        };
      }
    }

    // 5. Tổng quan mặc định nếu câu hỏi chung chung
    const menhPalace = chart.palaces[chart.menhChi];
    facts.push(`Bản mệnh ${chart.napAmName}`, `${chart.cucName}`, `Cung Mệnh ${menhPalace.canChi}`);
    return {
      provider: this.name,
      groundedFactsUsed: facts,
      answer: [
        `### Tóm tắt nhanh lá số của ${chart.displayName}`,
        `- **Bản mệnh:** ${chart.napAmName} • **Cục:** ${chart.cucName} • **Âm Dương:** ${chart.yinYangLabel}.`,
        `- **Cung Mệnh (${menhPalace.canChi}):** ${
          menhPalace.mainStars.map((s) => `${s.name} (${BRIGHTNESS_LABELS[s.brightness].short})`).join(", ") ||
          "Vô Chính Diệu"
        }.`,
        `- **Cung Thân:** Cư **${chart.thanPalaceName}** (${chart.palaces[chart.thanChi].canChi}).`,
        `- **Tứ Hóa năm sinh:** Lộc (${chart.tuHoaByYear.loc}), Quyền (${chart.tuHoaByYear.quyen}), Khoa (${chart.tuHoaByYear.khoa}), Kỵ (${chart.tuHoaByYear.ky}).`,
        "",
        "Bạn có thể hỏi cụ thể hơn như:",
        "- *\"Cung Quan Lộc của tôi nói lên điều gì?\"*",
        "- *\"Sao Tử Vi / Hóa Kỵ trên lá số của tôi nằm ở đâu và có ý nghĩa gì?\"*",
        "- *\"Phân tích vận trình năm 2026 (Đại vận, Tiểu vận, Lưu niên) của tôi\"*",
        "- *\"Tuần và Triệt trên lá số của tôi nằm ở cung nào?\"*",
      ].join("\n"),
    };
  }
}
