"use client";

import {
  AlertTriangle,
  BookOpen,
  Bot,
  CalendarRange,
  CheckCircle2,
  Clock,
  Grid,
  Info,
  Loader2,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AiAssistantPanel } from "@/components/ai/AiAssistantPanel";
import { AnnualFortunePanel } from "@/components/annual/AnnualFortunePanel";
import { TuViBoard } from "@/components/chart/TuViBoard";
import { InterpretationPanel } from "@/components/interpretation/InterpretationPanel";
import { HOUR_CHI_RANGES } from "@/lib/tuvi/constants";
import {
  AiChatMessage,
  AnnualFortuneReport,
  InterpretationSection,
  TuViChart,
} from "@/lib/tuvi/types";

interface ChartWorkspaceProps {
  chartId: string;
  chart: TuViChart;
  interpretation: InterpretationSection[];
  annualReport: AnnualFortuneReport;
  aiMessages: AiChatMessage[];
}

type WorkspaceTab = "board" | "interpretation" | "annual" | "ai";

export function ChartWorkspace({
  chartId,
  chart,
  interpretation,
  annualReport,
  aiMessages,
}: ChartWorkspaceProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("board");
  const [deleting, setDeleting] = useState(false);
  const [switchingHour, setSwitchingHour] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);

  async function handleDeleteChart() {
    const ok = window.confirm(
      "Bạn có chắc chắn muốn xóa vĩnh viễn lá số này cùng toàn bộ lịch sử hỏi đáp AI không? Hành động này không thể hoàn tác."
    );
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/charts/${encodeURIComponent(chartId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.push("/lap-la-so");
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  async function testCandidateHour(chiIndex: number) {
    setSwitchingHour(true);
    try {
      const res = await fetch("/api/charts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...chart.input,
          hourChiOverride: chiIndex,
          persist: true,
        }),
      });
      const data = (await res.json()) as { id?: string };
      if (res.ok && data.id) {
        router.push(`/la-so/${data.id}`);
      }
    } finally {
      setSwitchingHour(false);
    }
  }

  const tabs: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] = [
    { id: "board", label: "Lá số 12 cung", icon: <Grid className="h-4 w-4" /> },
    { id: "interpretation", label: "Luận giải 8 nhóm", icon: <BookOpen className="h-4 w-4" /> },
    { id: "annual", label: "Vận trình theo năm", icon: <CalendarRange className="h-4 w-4" /> },
    { id: "ai", label: "Trợ lý AI", icon: <Bot className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header lá số */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            LÁ SỐ CÁ NHÂN • {chart.ruleMeta.schoolName}
          </div>
          <h1 className="font-serif-display mt-1.5 text-3xl font-bold text-[#f4f1ea]">
            {chart.displayName}
          </h1>
          <p className="mt-1.5 text-sm text-[#aeb8ce]">
            Dương lịch {chart.solarDate.day}/{chart.solarDate.month}/{chart.solarDate.year} • Âm
            lịch {chart.lunarDate.day}/{chart.lunarDate.month}
            {chart.lunarDate.isLeapMonth ? " (nhuận)" : ""}/{chart.lunarDate.year} ({chart.yearCanChi}) •{" "}
            <strong className="text-[#e8cf7a]">{chart.napAmName}</strong> • {chart.cucName}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowRulesModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#cbd5e1] hover:border-[#d4af37]/45 hover:text-[#f4f1ea]"
          >
            <Info className="h-3.5 w-3.5 text-[#d4af37]" />
            Nguồn quy tắc &amp; Giới hạn
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={() => void handleDeleteChart()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/20 disabled:opacity-50"
          >
            {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
            Xóa dữ liệu lá số
          </button>
        </div>
      </div>

      {/* Cảnh báo đầu vào minh bạch (nếu thiếu giờ, không chắc giờ, Dạ Tý, tháng nhuận) */}
      {chart.warnings.length > 0 && (
        <div className="mt-5 space-y-2.5">
          {chart.warnings.map((w, idx) => (
            <div
              key={`${w.code}-${idx}`}
              className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                w.severity === "critical"
                  ? "border-rose-400/40 bg-rose-950/35 text-rose-100"
                  : w.severity === "warning"
                    ? "border-amber-400/40 bg-amber-950/30 text-amber-100"
                    : "border-sky-400/30 bg-sky-950/30 text-sky-100"
              }`}
            >
              {w.severity === "critical" ? (
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              )}
              <div>
                <div className="font-semibold">{w.title}</div>
                <p className="mt-0.5 opacity-90">{w.message}</p>
              </div>
            </div>
          ))}

          {/* Bộ chuyển nhanh khung giờ đối chiếu khi thiếu hoặc không chắc giờ sinh */}
          {(chart.input.hourStatus === "unknown" || chart.input.hourStatus === "uncertain") && (
            <div className="no-print rounded-xl border border-[#d4af37]/30 bg-[#10182b] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#e8cf7a]">
                <Clock className="h-4 w-4" />
                Đối chiếu nhanh theo khung giờ sinh (12 Địa Chi):
                {switchingHour && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {HOUR_CHI_RANGES.map((h) => {
                  const active = chart.hourChiIndex === h.chiIndex;
                  return (
                    <button
                      key={h.chiIndex}
                      type="button"
                      disabled={switchingHour}
                      onClick={() => void testCandidateHour(h.chiIndex)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs transition ${
                        active
                          ? "border-[#d4af37] bg-[#d4af37] font-semibold text-[#080d1a]"
                          : "border-white/15 bg-[#080d1a] text-[#cbd5e1] hover:border-[#d4af37]/50"
                      }`}
                    >
                      {h.chiName} ({h.label})
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Thanh chuyển 4 không gian chính */}
      <div className="no-print mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                active
                  ? "border-[#d4af37] bg-[#d4af37] text-[#080d1a] shadow-[0_6px_20px_rgba(212,175,55,0.25)]"
                  : "border-white/12 bg-[#10182b] text-[#cbd5e1] hover:border-[#d4af37]/40 hover:text-[#f4f1ea]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Nội dung tab */}
      <div className="mt-6">
        {activeTab === "board" && <TuViBoard chart={chart} />}
        {activeTab === "interpretation" && <InterpretationPanel sections={interpretation} />}
        {activeTab === "annual" && (
          <AnnualFortunePanel chartId={chartId} initialReport={annualReport} />
        )}
        {activeTab === "ai" && (
          <AiAssistantPanel chartId={chartId} initialMessages={aiMessages} />
        )}
      </div>

      {/* Modal minh bạch quy tắc & các phần chưa hoàn thiện */}
      {showRulesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="celestial-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6">
            <h3 className="font-serif-display text-xl font-bold text-[#f3e09f]">
              Hồ sơ minh bạch thuật toán &amp; Trường phái
            </h3>
            <p className="mt-2 text-xs text-[#aeb8ce]">
              <strong>Trường phái:</strong> {chart.ruleMeta.schoolName}
              <br />
              <strong>Tài liệu tham chiếu:</strong> {chart.ruleMeta.primaryReference}
              <br />
              <strong>Lịch pháp:</strong> {chart.ruleMeta.calendarReference}
            </p>

            <div className="mt-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Các quy tắc đã kiểm chứng &amp; triển khai
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#cbd5e1]">
                {chart.ruleMeta.verifiedModules.map((m, i) => (
                  <li key={i}>• {m}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-amber-400/30 bg-amber-950/25 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Các hạng mục chưa hoàn thiện (công bố minh bạch)
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-amber-100/90">
                {chart.ruleMeta.unverifiedOrPlanned.map((u, i) => (
                  <li key={i}>• {u}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowRulesModal(false)}
                className="btn-gold rounded-lg px-4 py-2 text-xs"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
