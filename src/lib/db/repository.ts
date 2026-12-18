import {
  AiChatMessage,
  SavedChartRecord,
  SavedChartSummary,
  TuViChart,
} from "../tuvi/types";

/**
 * Abstract repository interface so MVP SQLite storage can migrate cleanly
 * to PostgreSQL without touching API routes or domain logic.
 */
export interface ChartRepository {
  saveChart(chart: TuViChart): SavedChartRecord;
  getChartById(id: string): SavedChartRecord | null;
  listCharts(limit?: number): SavedChartSummary[];
  deleteChart(id: string): boolean;

  addAiMessage(
    chartId: string,
    role: "user" | "assistant",
    content: string,
    provider: string
  ): AiChatMessage;
  listAiMessages(chartId: string): AiChatMessage[];
}
