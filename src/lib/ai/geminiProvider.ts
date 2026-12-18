import { BRIGHTNESS_LABELS } from "../tuvi/constants";
import { TuViChart } from "../tuvi/types";
import { AiAssistantRequest, AiAssistantResponse, AIProvider } from "./types";

function buildStrictChartContext(chart: TuViChart): string {
  const palaceLines = chart.palaces.map((p) => {
    const main = p.mainStars
      .map((s) => `${s.name}(${BRIGHTNESS_LABELS[s.brightness]?.short || "-"})`)
      .join(", ");
    const aux = p.auxStars.map((s) => s.name).join(", ");
    const flags = [
      p.isMenh ? "MỆNH" : null,
      p.isThan ? "THÂN" : null,
      p.tuanKhong ? "TUẦN" : null,
      p.trietKhong ? "TRIỆT" : null,
    ]
      .filter(Boolean)
      .join("/");
    return `- Cung ${p.palaceName} [${p.canChi}] (ĐV ${p.daiVanStartAge}-${p.daiVanEndAge}t)${flags ? ` (${flags})` : ""}: Chính tinh [${main || "Vô Chính Diệu"}]; Phụ tinh [${aux}]`;
  });

  return [
    `THÔNG TIN LÁ SỐ ĐÃ TÍNH TOÁN (NGUỒN CHÂN LÝ DUY NHẤT — KHÔNG ĐƯỢC THAY ĐỔI HOẶC BỊA VỊ TRÍ SAO):`,
    `- Trường phái: ${chart.ruleMeta.schoolName}`,
    `- Dương lịch: ${chart.solarDate.day}/${chart.solarDate.month}/${chart.solarDate.year}`,
    `- Âm lịch: ${chart.lunarDate.day}/${chart.lunarDate.month}${chart.lunarDate.isLeapMonth ? " nhuận" : ""}/${chart.lunarDate.year} (${chart.yearCanChi})`,
    `- Giờ sinh: ${chart.hourChiName} (${chart.hourRangeLabel}) | Đủ giờ sinh: ${chart.isComplete ? "Có" : "KHÔNG (đang giả định)"}`,
    `- Âm Dương: ${chart.yinYangLabel} | Bản Mệnh: ${chart.napAmName} | Cục: ${chart.cucName}`,
    `- Quan hệ Mệnh-Cục: ${chart.menhCucRelation}`,
    `- Cung Thân cư: ${chart.thanPalaceName} | Mệnh chủ: ${chart.menhChu} | Thân chủ: ${chart.thanChu}`,
    `- Tứ Hóa năm sinh: Lộc=${chart.tuHoaByYear.loc}, Quyền=${chart.tuHoaByYear.quyen}, Khoa=${chart.tuHoaByYear.khoa}, Kỵ=${chart.tuHoaByYear.ky}`,
    `- Vận trình năm ${chart.annualCycle.targetYear} (${chart.annualCycle.targetYearCanChi}, ${chart.annualCycle.lunarAge} tuổi mụ):`,
    `  + Đại vận: ${chart.annualCycle.daiVan ? `${chart.annualCycle.daiVan.palaceName} (${chart.annualCycle.daiVan.startAge}-${chart.annualCycle.daiVan.endAge}t)` : "N/A"}`,
    `  + Tiểu vận: ${chart.annualCycle.tieuVan.chiName} (${chart.annualCycle.tieuVan.palaceName} gốc)`,
    `  + Lưu niên Thái Tuế: ${chart.annualCycle.luuNien.chiName} (${chart.annualCycle.luuNien.palaceName} gốc)`,
    `CHI TIẾT 12 CUNG:`,
    ...palaceLines,
  ].join("\n");
}

/**
 * Tích hợp Gemini API hoàn toàn ở phía server (đọc GEMINI_API_KEY từ biến môi trường server).
 * Không bao giờ để lộ API key xuống trình duyệt.
 */
export class GeminiServerProvider implements AIProvider {
  readonly name = "gemini-api-server";

  isAvailable(): boolean {
    return Boolean(process.env.GEMINI_API_KEY?.trim());
  }

  async answer(request: AiAssistantRequest): Promise<AiAssistantResponse> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured on the server.");
    }

    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
    const systemPrompt = [
      "Bạn là Trợ lý Tử Vi của nền tảng MỆNH BÀN — trả lời bằng tiếng Việt hiện đại, dễ hiểu, ấm áp và tỉnh táo.",
      "QUY TẮC BẮT BUỘC:",
      "1. CHỈ sử dụng vị trí sao, cung, Cục, Đại vận, Tiểu vận và Lưu niên có trong DỮ LIỆU LÁ SỐ ĐÃ TÍNH TOÁN bên dưới. Tuyệt đối KHÔNG tự bịa vị trí sao hoặc sửa kết quả tính toán.",
      "2. Giải thích các thuật ngữ tử vi bằng ngôn ngữ đời thường dễ hiểu cho người mới.",
      "3. Không khẳng định tuyệt đối về tương lai, không dùng ngôn từ hù dọa hay mê tín; luôn nhấn mạnh góc nhìn chiêm nghiệm và sự chủ động của cá nhân.",
      "4. Trình bày gọn gàng, trích dẫn rõ tên cung và tên sao làm cơ sở.",
      "",
      buildStrictChartContext(request.chart),
    ].join("\n");

    const contents = [
      ...(request.history ?? []).slice(-6).map((h) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.content }],
      })),
      {
        role: "user",
        parts: [{ text: request.question }],
      },
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 900,
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini API returned status ${res.status}`);
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    return {
      answer: text,
      provider: `${this.name}:${model}`,
      groundedFactsUsed: [
        `Bản mệnh ${request.chart.napAmName}`,
        `${request.chart.cucName}`,
        `Cung Mệnh ${request.chart.palaces[request.chart.menhChi].canChi}`,
      ],
    };
  }
}
