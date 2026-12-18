import { NextRequest, NextResponse } from "next/server";
import { getChartRepository } from "@/lib/db";
import { generateAnnualFortuneReport } from "@/lib/interpretation/annual";
import { generateChartInterpretation } from "@/lib/interpretation/generator";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const repo = getChartRepository();
    const record = repo.getChartById(id);
    if (!record) {
      return NextResponse.json(
        { error: "Không tìm thấy lá số hoặc lá số đã được xóa." },
        { status: 404 }
      );
    }

    const interpretation = generateChartInterpretation(record.chart);
    const annualReport = generateAnnualFortuneReport(
      record.chart,
      record.chart.annualCycle.targetYear
    );
    const aiMessages = repo.listAiMessages(id);

    return NextResponse.json({
      record,
      interpretation,
      annualReport,
      aiMessages,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Lỗi đọc dữ liệu lá số.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const repo = getChartRepository();
    const deleted = repo.deleteChart(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Không tìm thấy lá số cần xóa." },
        { status: 404 }
      );
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Không thể xóa lá số.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
