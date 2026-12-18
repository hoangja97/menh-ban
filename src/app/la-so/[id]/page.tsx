import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { ChartWorkspace } from "@/components/chart/ChartWorkspace";
import { getChartRepository } from "@/lib/db";
import { generateAnnualFortuneReport } from "@/lib/interpretation/annual";
import { generateChartInterpretation } from "@/lib/interpretation/generator";

export const dynamic = "force-dynamic";

export default async function ChartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repo = getChartRepository();
  const record = repo.getChartById(id);

  if (!record) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="celestial-card rounded-2xl p-8">
          <Compass className="mx-auto h-10 w-10 text-[#d4af37]" />
          <h1 className="font-serif-display mt-4 text-2xl font-bold text-[#f4f1ea]">
            Không tìm thấy lá số này
          </h1>
          <p className="mt-2 text-sm text-[#aeb8ce]">
            Lá số có thể đã bị xóa khỏi cơ sở dữ liệu hoặc đường dẫn không hợp lệ.
          </p>
          <Link
            href="/lap-la-so"
            className="btn-gold mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Lập lá số mới
          </Link>
        </div>
      </div>
    );
  }

  const interpretation = generateChartInterpretation(record.chart);
  const annualReport = generateAnnualFortuneReport(
    record.chart,
    record.chart.annualCycle.targetYear
  );
  const aiMessages = repo.listAiMessages(id);

  return (
    <ChartWorkspace
      chartId={record.id}
      chart={record.chart}
      interpretation={interpretation}
      annualReport={annualReport}
      aiMessages={aiMessages}
    />
  );
}
