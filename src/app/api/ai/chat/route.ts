import { NextRequest, NextResponse } from "next/server";
import { askChartAssistant } from "@/lib/ai/assistant";
import { getChartRepository } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { chartId?: string; question?: string };
    if (!body.chartId || !body.question) {
      return NextResponse.json(
        { error: "Thiếu mã lá số (chartId) hoặc nội dung câu hỏi (question)." },
        { status: 400 }
      );
    }

    const repo = getChartRepository();
    const record = repo.getChartById(body.chartId);
    if (!record) {
      return NextResponse.json(
        { error: "Không tìm thấy lá số để đối chiếu dữ liệu." },
        { status: 404 }
      );
    }

    const history = repo.listAiMessages(body.chartId).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const response = await askChartAssistant({
      chart: record.chart,
      question: body.question,
      history,
    });

    const userMsg = repo.addAiMessage(body.chartId, "user", body.question.trim(), "user");
    const assistantMsg = repo.addAiMessage(
      body.chartId,
      "assistant",
      response.answer,
      response.provider
    );

    return NextResponse.json({
      userMessage: userMsg,
      assistantMessage: assistantMsg,
      groundedFactsUsed: response.groundedFactsUsed,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Trợ lý AI gặp lỗi khi xử lý câu hỏi.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
