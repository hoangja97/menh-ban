import { generateChartInterpretation } from '../../interpretation-engine/src/engine';
import type { TuViChartResult } from '../../tuvi-engine/src/types';

export interface AiChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface GroundedAiResponse {
  answer: string;
  provider: 'gemini-api' | 'deterministic-fallback';
  groundedFactsUsed: string[];
}

export function buildGroundedSystemPrompt(chart: TuViChartResult): string {
  const compactChart = {
    school: chart.metadata.school,
    yinYangLabel: chart.yinYangLabel,
    yearCanChi: `${chart.yearCanName} ${chart.yearChiName}`,
    lunarDate: chart.lunarDate,
    hourChiName: chart.hourChiName,
    napAm: chart.napAm.name,
    cuc: chart.cuc.name,
    palaces: chart.palaces.map((p) => ({
      palaceName: p.palaceName,
      canChi: `${p.canName} ${p.chiName}`,
      isMenh: p.isMenh,
      isThan: p.isThan,
      daiVan: `${p.majorCycleStartAge}-${p.majorCycleEndAge}`,
      stars: p.stars.map((s) => ({
        name: s.name,
        category: s.category,
        brightness: s.brightness,
        tuHoa: s.tuHoa,
      })),
    })),
    annualCycle: chart.annualCycle,
    warnings: chart.warnings.map((w) => w.message),
  };

  return [
    'Bạn là Trợ lý luận giải Tử Vi Đẩu Số của nền tảng MỆNH BÀN.',
    'NGUYÊN TẮC BẮT BUỘC:',
    '1. Chỉ sử dụng dữ liệu lá số JSON được cung cấp dưới đây. TUYỆT ĐỐI KHÔNG tự bịa đặt vị trí sao, cung hoặc vận hạn không có trong JSON.',
    '2. Nếu palaces rỗng (thiếu giờ sinh), phải nói rõ không thể luận 12 cung và chỉ trả lời phần Can Chi năm sinh / Nạp Âm.',
    '3. Giải thích bằng tiếng Việt hiện đại, điềm tĩnh, mang tính chiêm nghiệm văn hóa, không mê tín hoặc định mệnh tuyệt đối.',
    '4. Luôn trích dẫn tên cung và tên sao cụ thể làm căn cứ.',
    '',
    'DỮ LIỆU LÁ SỐ JSON:',
    JSON.stringify(compactChart),
  ].join('\n');
}

function buildDeterministicFallback(
  chart: TuViChartResult,
  question: string
): GroundedAiResponse {
  const interpretation = generateChartInterpretation(chart);
  const q = question.toLowerCase();

  let matched = interpretation.sections[0];
  if (q.includes('tính cách') || q.includes('tư duy')) {
    matched = interpretation.sections.find((s) => s.key === 'TINH_CACH') ?? matched;
  } else if (q.includes('sự nghiệp') || q.includes('công việc') || q.includes('công danh')) {
    matched = interpretation.sections.find((s) => s.key === 'SU_NGHIEP') ?? matched;
  } else if (q.includes('tài') || q.includes('tiền') || q.includes('lộc')) {
    matched = interpretation.sections.find((s) => s.key === 'TAI_CHINH') ?? matched;
  } else if (q.includes('tình') || q.includes('duyên') || q.includes('hôn nhân') || q.includes('vợ') || q.includes('chồng')) {
    matched = interpretation.sections.find((s) => s.key === 'TINH_DUYEN') ?? matched;
  } else if (q.includes('gia đình') || q.includes('phúc')) {
    matched = interpretation.sections.find((s) => s.key === 'GIA_DINH') ?? matched;
  } else if (q.includes('sức khỏe') || q.includes('bệnh')) {
    matched = interpretation.sections.find((s) => s.key === 'SUC_KHOE') ?? matched;
  } else if (q.includes('vận') || q.includes('năm') || q.includes('hạn') || q.includes('tiểu vận')) {
    matched = interpretation.sections.find((s) => s.key === 'VAN_TRINH') ?? matched;
  }

  const lines = [
    `**[${matched.title}]**`,
    matched.summary,
    ...(matched.positives.length > 0 ? [`- Điểm thuận lợi: ${matched.positives.join(' ')}`] : []),
    ...(matched.cautions.length > 0 ? [`- Lưu ý: ${matched.cautions.join(' ')}`] : []),
    `- Gợi ý: ${matched.advice}`,
  ];

  return {
    answer: lines.join('\n'),
    provider: 'deterministic-fallback',
    groundedFactsUsed: [...matched.palacesUsed, ...matched.starsCited],
  };
}

export async function answerChartQuestion(params: {
  chart: TuViChartResult;
  question: string;
  history?: AiChatMessage[];
}): Promise<GroundedAiResponse> {
  const { chart, question, history = [] } = params;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return buildDeterministicFallback(chart, question);
  }

  try {
    const systemPrompt = buildGroundedSystemPrompt(chart);
    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      { role: 'user', parts: [{ text: question }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.3 },
        }),
      }
    );

    if (!res.ok) {
      return buildDeterministicFallback(chart, question);
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      return buildDeterministicFallback(chart, question);
    }

    return {
      answer: text,
      provider: 'gemini-api',
      groundedFactsUsed: chart.palaces.map((p) => `${p.palaceName} (${p.canName} ${p.chiName})`),
    };
  } catch {
    return buildDeterministicFallback(chart, question);
  }
}
