import { NextRequest, NextResponse } from "next/server";
import { answerChartQuestion, type AiChatMessage } from "@ai-assistant/assistant";
import type { TuViChartResult } from "@tuvi-engine/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      chart?: TuViChartResult;
      question?: string;
      history?: AiChatMessage[];
    };

    if (!body.chart || !body.question?.trim()) {
      return NextResponse.json(
        { error: "Thiếu dữ liệu lá số (chart) hoặc câu hỏi (question)." },
        { status: 400 }
      );
    }

    const result = await answerChartQuestion({
      chart: body.chart,
      question: body.question.trim(),
      history: body.history ?? [],
    });

    return NextResponse.json(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Không thể xử lý câu hỏi lúc này.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
