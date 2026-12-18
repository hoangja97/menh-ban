import { NextRequest, NextResponse } from "next/server";
import { getChartRepository } from "@/lib/db";
import { generateAnnualFortuneReport } from "@/lib/interpretation/annual";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const yearParam = req.nextUrl.searchParams.get("year");
    const targetYear = yearParam ? Number(yearParam) : new Date().getFullYear();

    if (!Number.isInteger(targetYear) || targetYear < 1900 || targetYear > 2100) {
      return NextResponse.json(
        { error: "Năm xem vận trình phải nằm trong giai đoạn 1900 – 2100." },
        { status: 400 }
      );
    }

    const repo = getChartRepository();
    const record = repo.getChartById(id);
    if (!record) {
      return NextResponse.json({ error: "Không tìm thấy lá số." }, { status: 404 });
    }

    const report = generateAnnualFortuneReport(record.chart, targetYear);
    return NextResponse.json({ report });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Không thể tính vận trình năm.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
