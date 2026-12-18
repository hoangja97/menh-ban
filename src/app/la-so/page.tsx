import { generateDetailedReport } from "@interpretation-engine/detailed-report";
import { generateChartInterpretation } from "@interpretation-engine/engine";
import { buildTuViChart } from "@tuvi-engine/engine";
import type {
  CalendarType,
  GenderRule,
  NightZiRule,
  TimeCertainty,
  TuHoaSchool,
} from "@tuvi-engine/types";
import { LaSoWorkspace } from "@/components/LaSoWorkspace";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function strParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
  fallback: string
): string {
  const val = params[key];
  return typeof val === "string" ? val : fallback;
}

export default async function LaSoPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const year = Number(strParam(params, "year", "1990"));
  const month = Number(strParam(params, "month", "1"));
  const day = Number(strParam(params, "day", "27"));
  const gender = (strParam(params, "gender", "MALE") as GenderRule) || "MALE";
  const calendarType =
    (strParam(params, "calendarType", "SOLAR") as CalendarType) || "SOLAR";
  const timeCertainty =
    (strParam(params, "timeCertainty", "EXACT") as TimeCertainty) || "EXACT";
  const nightZiRule =
    (strParam(params, "nightZiRule", "NEXT_DAY") as NightZiRule) || "NEXT_DAY";
  const tuHoaSchool =
    (strParam(params, "tuHoaSchool", "NAM_PHAI") as TuHoaSchool) || "NAM_PHAI";
  const targetYear = Number(strParam(params, "targetYear", "2026"));
  const hour = params.hour !== undefined ? Number(params.hour) : 0;
  const minute = params.minute !== undefined ? Number(params.minute) : 30;
  const displayName = strParam(params, "name", "Lá số mẫu (Canh Ngọ 1990)");
  const isLeapMonth = strParam(params, "isLeapMonth", "0") === "1";

  const chart = buildTuViChart({
    displayName,
    gender,
    calendarType,
    year,
    month,
    day,
    isLeapMonth,
    hour: timeCertainty === "UNKNOWN" ? undefined : hour,
    minute: timeCertainty === "UNKNOWN" ? undefined : minute,
    timeCertainty,
    nightZiRule,
    tuHoaSchool,
    targetYear,
  });

  const interpretation = generateChartInterpretation(chart);
  const detailedReport = generateDetailedReport(chart);

  return (
    <LaSoWorkspace
      chart={chart}
      displayName={displayName}
      interpretation={interpretation}
      report={detailedReport}
    />
  );
}
