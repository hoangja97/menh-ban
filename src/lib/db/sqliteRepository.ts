import crypto from "crypto";
import fs from "fs";
import path from "path";
import { DatabaseSync } from "node:sqlite";
import {
  AiChatMessage,
  SavedChartRecord,
  SavedChartSummary,
  TuViChart,
} from "../tuvi/types";
import { ChartRepository } from "./repository";

interface ChartRow {
  id: string;
  display_name: string | null;
  gender: "male" | "female";
  calendar_type: "solar" | "lunar";
  birth_year: number;
  birth_month: number;
  birth_day: number;
  is_leap_month: number;
  birth_hour: number | null;
  birth_minute: number | null;
  hour_status: "exact" | "uncertain" | "unknown";
  timezone_offset: number;
  birth_place: string | null;
  school_id: string;
  chart_payload: string;
  created_at: string;
  updated_at: string;
}

interface AiMessageRow {
  id: string;
  chart_id: string;
  role: "user" | "assistant";
  content: string;
  provider: string;
  created_at: string;
}

export class SqliteChartRepository implements ChartRepository {
  private db: DatabaseSync;

  constructor(dbPath?: string) {
    const resolvedPath =
      dbPath ??
      process.env.MENHBAN_SQLITE_PATH ??
      path.join(process.cwd(), "data", "menhban.sqlite");

    if (resolvedPath !== ":memory:") {
      fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
    }

    this.db = new DatabaseSync(resolvedPath);
    this.db.exec("PRAGMA foreign_keys = ON;");
    this.db.exec("PRAGMA journal_mode = WAL;");
    this.migrate();
  }

  private migrate(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS charts (
        id TEXT PRIMARY KEY,
        display_name TEXT,
        gender TEXT NOT NULL CHECK(gender IN ('male', 'female')),
        calendar_type TEXT NOT NULL CHECK(calendar_type IN ('solar', 'lunar')),
        birth_year INTEGER NOT NULL,
        birth_month INTEGER NOT NULL,
        birth_day INTEGER NOT NULL,
        is_leap_month INTEGER NOT NULL DEFAULT 0,
        birth_hour INTEGER,
        birth_minute INTEGER,
        hour_status TEXT NOT NULL CHECK(hour_status IN ('exact', 'uncertain', 'unknown')),
        timezone_offset REAL NOT NULL DEFAULT 7,
        birth_place TEXT,
        school_id TEXT NOT NULL DEFAULT 'nam-phai-thai-thu-lang',
        chart_payload TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_charts_created_at ON charts(created_at DESC);

      CREATE TABLE IF NOT EXISTS ai_messages (
        id TEXT PRIMARY KEY,
        chart_id TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('user', 'assistant')),
        content TEXT NOT NULL,
        provider TEXT NOT NULL,
        created_at TEXT NOT NULL,
        FOREIGN KEY (chart_id) REFERENCES charts(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_ai_messages_chart ON ai_messages(chart_id, created_at ASC);
    `);
  }

  saveChart(chart: TuViChart): SavedChartRecord {
    const id = chart.id ?? crypto.randomUUID();
    const now = new Date().toISOString();
    const chartWithId: TuViChart = {
      ...chart,
      id,
      createdAt: now,
    };

    const stmt = this.db.prepare(`
      INSERT INTO charts (
        id, display_name, gender, calendar_type,
        birth_year, birth_month, birth_day, is_leap_month,
        birth_hour, birth_minute, hour_status, timezone_offset,
        birth_place, school_id, chart_payload, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      chartWithId.displayName,
      chartWithId.input.gender,
      chartWithId.input.calendarType,
      chartWithId.input.year,
      chartWithId.input.month,
      chartWithId.input.day,
      chartWithId.input.isLeapMonth ? 1 : 0,
      chartWithId.input.hour ?? null,
      chartWithId.input.minute ?? null,
      chartWithId.input.hourStatus,
      chartWithId.input.timezoneOffset,
      chartWithId.input.birthPlace ?? null,
      chartWithId.ruleMeta.schoolId,
      JSON.stringify(chartWithId),
      now,
      now
    );

    return {
      id,
      displayName: chartWithId.displayName,
      gender: chartWithId.input.gender,
      calendarType: chartWithId.input.calendarType,
      birthYear: chartWithId.input.year,
      birthMonth: chartWithId.input.month,
      birthDay: chartWithId.input.day,
      isLeapMonth: Boolean(chartWithId.input.isLeapMonth),
      birthHour: chartWithId.input.hour ?? null,
      birthMinute: chartWithId.input.minute ?? null,
      hourStatus: chartWithId.input.hourStatus,
      timezoneOffset: chartWithId.input.timezoneOffset,
      birthPlace: chartWithId.input.birthPlace ?? null,
      schoolId: chartWithId.ruleMeta.schoolId,
      chart: chartWithId,
      createdAt: now,
      updatedAt: now,
    };
  }

  getChartById(id: string): SavedChartRecord | null {
    const stmt = this.db.prepare("SELECT * FROM charts WHERE id = ?");
    const row = stmt.get(id) as unknown as ChartRow | undefined;
    if (!row) return null;

    const chart = JSON.parse(row.chart_payload) as TuViChart;
    return {
      id: row.id,
      displayName: row.display_name ?? "Ẩn danh",
      gender: row.gender,
      calendarType: row.calendar_type,
      birthYear: row.birth_year,
      birthMonth: row.birth_month,
      birthDay: row.birth_day,
      isLeapMonth: row.is_leap_month === 1,
      birthHour: row.birth_hour,
      birthMinute: row.birth_minute,
      hourStatus: row.hour_status,
      timezoneOffset: row.timezone_offset,
      birthPlace: row.birth_place,
      schoolId: row.school_id,
      chart,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  listCharts(limit = 20): SavedChartSummary[] {
    const stmt = this.db.prepare(
      "SELECT * FROM charts ORDER BY created_at DESC LIMIT ?"
    );
    const rows = stmt.all(limit) as unknown as ChartRow[];

    return rows.map((row) => {
      const chart = JSON.parse(row.chart_payload) as TuViChart;
      const s = chart.solarDate;
      const l = chart.lunarDate;
      return {
        id: row.id,
        displayName: row.display_name ?? "Ẩn danh",
        gender: row.gender,
        solarDateLabel: `${String(s.day).padStart(2, "0")}/${String(s.month).padStart(2, "0")}/${s.year}`,
        lunarDateLabel: `${String(l.day).padStart(2, "0")}/${String(l.month).padStart(2, "0")}${l.isLeapMonth ? " (nhuận)" : ""}/${l.year}`,
        yearCanChi: chart.yearCanChi,
        napAmName: chart.napAmName,
        cucName: chart.cucName,
        hourStatus: row.hour_status,
        createdAt: row.created_at,
      };
    });
  }

  deleteChart(id: string): boolean {
    const stmt = this.db.prepare("DELETE FROM charts WHERE id = ?");
    const result = stmt.run(id);
    return Number(result.changes) > 0;
  }

  addAiMessage(
    chartId: string,
    role: "user" | "assistant",
    content: string,
    provider: string
  ): AiChatMessage {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stmt = this.db.prepare(`
      INSERT INTO ai_messages (id, chart_id, role, content, provider, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(id, chartId, role, content, provider, now);

    return {
      id,
      chartId,
      role,
      content,
      provider,
      createdAt: now,
    };
  }

  listAiMessages(chartId: string): AiChatMessage[] {
    const stmt = this.db.prepare(
      "SELECT * FROM ai_messages WHERE chart_id = ? ORDER BY created_at ASC"
    );
    const rows = stmt.all(chartId) as unknown as AiMessageRow[];
    return rows.map((r) => ({
      id: r.id,
      chartId: r.chart_id,
      role: r.role,
      content: r.content,
      provider: r.provider,
      createdAt: r.created_at,
    }));
  }
}
