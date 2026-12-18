import { NextRequest, NextResponse } from "next/server";
import { getChartRepository } from "@/lib/db";
import { generateAnnualFortuneReport } from "@/lib/interpretation/annual";
import { generateChartInterpretation } from "@/lib/interpretation/generator";
import { calculateTuViChart } from "@/lib/tuvi/engine";
import { BirthInput } from "@/lib/tuvi/types";

export async function GET() {
  try {
    const repo = getChartRepository();
    const charts = repo.listCharts(30);
    return NextResponse.json({ charts });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Không thể tải danh sách lá số.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<BirthInput> & { persist?: boolean };

    const input: BirthInput = {
      displayName: typeof body.displayName === "string" ? body.displayName.slice(0, 80) : undefined,
      gender: body.gender === "female" ? "female" : "male",
      calendarType: body.calendarType === "lunar" ? "lunar" : "solar",
      year: Number(body.year),
      month: Number(body.month),
      day: Number(body.day),
      isLeapMonth: Boolean(body.isLeapMonth),
      hour: body.hour === null || body.hour === undefined || body.hour === ("" as unknown)
        ? null
        : Number(body.hour),
      minute: body.minute === null || body.minute === undefined || body.minute === ("" as unknown)
        ? null
        : Number(body.minute),
      hourChiOverride:
        typeof body.hourChiOverride === "number" ? body.hourChiOverride : null,
      hourStatus:
        body.hourStatus === "unknown" || body.hourStatus === "uncertain"
          ? body.hourStatus
          : "exact",
      timezoneOffset:
        typeof body.timezoneOffset === "number" && !Number.isNaN(body.timezoneOffset)
          ? body.timezoneOffset
          : 7,
      birthPlace: typeof body.birthPlace === "string" ? body.birthPlace.slice(0, 100) : undefined,
      viewYear:
        typeof body.viewYear === "number" && body.viewYear >= 1900 && body.viewYear <= 2100
          ? body.viewYear
          : new Date().getFullYear(),
    };

    const chart = calculateTuViChart(input);
    const interpretation = generateChartInterpretation(chart);
    const annualReport = generateAnnualFortuneReport(chart, chart.annualCycle.targetYear);

    const shouldPersist = body.persist !== false;
    let id: string | undefined;
    if (shouldPersist) {
      const repo = getChartRepository();
      const saved = repo.saveChart(chart);
      id = saved.id;
      chart.id = saved.id;
      chart.createdAt = saved.createdAt;
    }

    return NextResponse.json(
      {
        id,
        chart,
        interpretation,
        annualReport,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Dữ liệu đầu vào không hợp lệ.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
