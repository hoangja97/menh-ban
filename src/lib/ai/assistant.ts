import { GeminiServerProvider } from "./geminiProvider";
import { GroundedChartAssistant } from "./groundedFallback";
import { AiAssistantRequest, AiAssistantResponse } from "./types";

const geminiProvider = new GeminiServerProvider();
const groundedFallback = new GroundedChartAssistant();

/**
 * Dịch vụ Trợ lý AI luận giải độc lập:
 * - Nếu server đã cấu hình GEMINI_API_KEY: gọi Gemini API kèm toàn bộ dữ liệu lá số đã tính toán làm ngữ cảnh bắt buộc.
 * - Nếu chưa cấu hình hoặc API tạm gián đoạn: chuyển sang bộ Grounded Rule-Based Assistant dựa trên dữ liệu lá số thật (không bịa đặt).
 */
export async function askChartAssistant(
  request: AiAssistantRequest
): Promise<AiAssistantResponse> {
  const cleanQuestion = request.question.trim();
  if (!cleanQuestion) {
    throw new Error("Vui lòng nhập câu hỏi cần giải thích về lá số.");
  }
  if (cleanQuestion.length > 1200) {
    throw new Error("Câu hỏi tối đa 1.200 ký tự để đảm bảo phản hồi tập trung.");
  }

  if (geminiProvider.isAvailable()) {
    try {
      return await geminiProvider.answer({
        ...request,
        question: cleanQuestion,
      });
    } catch {
      // Fall back gracefully without leaking provider errors or API keys
    }
  }

  return groundedFallback.answer({
    ...request,
    question: cleanQuestion,
  });
}
