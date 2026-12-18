"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Coins,
  FileDown,
  Heart,
  HeartPulse,
  MessageSquare,
  PenSquare,
  Send,
  Share2,
  Sparkles,
  User,
  XCircle,
  Zap,
} from "lucide-react";
import type {
  DetailConditionCard,
  DetailedReport,
} from "@interpretation-engine/detailed-report";
import type { ChartInterpretationResult } from "@interpretation-engine/types";
import type { TuViChartResult } from "@tuvi-engine/types";
import { AiChatPanel } from "@/components/AiChatPanel";
import { TuViChartGrid } from "@/components/TuViChartGrid";

type WorkspaceTab = "OVERVIEW" | "REPORT" | "ANNUAL" | "AI";
type RightSubTab = "TONG_QUAN" | "TAI_LOC" | "HAN_NAM" | "LOI_KHUYEN";

const RATING_BADGE: Record<
  DetailConditionCard["rating"],
  { label: string; cls: string }
> = {
  TOT: {
    label: "TỐT",
    cls: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  },
  BINH_HOA: {
    label: "BÌNH HÒA",
    cls: "border-slate-500/40 bg-slate-500/15 text-slate-300",
  },
  XAU: {
    label: "LƯU Ý",
    cls: "border-rose-500/40 bg-rose-500/15 text-rose-300",
  },
};

function MiniRing({
  score,
  color,
  icon: Icon,
  label,
  onClick,
}: {
  score: number;
  color: string;
  icon: typeof Briefcase;
  label: string;
  onClick: () => void;
}) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-1 group cursor-pointer"
      title={`${label}: ${score}/100`}
    >
      <div className="relative flex h-11 w-11 items-center justify-center">
        <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r={r}
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="3.5"
          />
          <circle
            cx="22"
            cy="22"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="3.5"
            strokeDasharray={c}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <Icon className="absolute h-4 w-4 text-slate-200 transition group-hover:scale-110" />
      </div>
      <span className="text-[10px] text-slate-400 group-hover:text-[#F0C45A]">
        {label}
      </span>
    </button>
  );
}

export function LaSoWorkspace({
  chart,
  displayName,
  interpretation,
  report,
}: {
  chart: TuViChartResult;
  displayName: string;
  interpretation: ChartInterpretationResult;
  report: DetailedReport;
}) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("OVERVIEW");
  const [activePartId, setActivePartId] = useState<string>("phan-1");
  const [rightTab, setRightTab] = useState<RightSubTab>("TONG_QUAN");
  const [copied, setCopied] = useState(false);

  // Mini AI widget state
  const [miniQuestion, setMiniQuestion] = useState("");
  const [miniAnswer, setMiniAnswer] = useState<string | null>(null);
  const [miniLoading, setMiniLoading] = useState(false);

  const scorecard = report.part1Overview.palaceScorecard;
  const getScore = (key: string) =>
    scorecard.find((p) => p.palaceKey === key)?.score ?? 70;
  const avgScore =
    scorecard.length > 0
      ? Math.round(
          scorecard.reduce((acc, p) => acc + p.score, 0) / scorecard.length
        )
      : 72;

  const activeChapter = report.palaceChapters.find(
    (c) => `phan-${c.palaceKey}` === activePartId
  );

  const openPalaceChapter = (palaceKey: string) => {
    setActivePartId(`phan-${palaceKey}`);
    setActiveTab("REPORT");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleMiniAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = miniQuestion.trim();
    if (!q || miniLoading) return;
    setMiniLoading(true);
    try {
      const res = await fetch("/api/tuvi/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chart, question: q }),
      });
      const data = (await res.json()) as { answer?: string };
      setMiniAnswer(data.answer ?? "Không có phản hồi.");
      setMiniQuestion("");
    } catch {
      setMiniAnswer("Không thể kết nối trợ lý AI.");
    } finally {
      setMiniLoading(false);
    }
  };

  const careerSec = interpretation.sections.find((s) => s.key === "SU_NGHIEP");
  const financeSec = interpretation.sections.find((s) => s.key === "TAI_CHINH");
  const loveSec = interpretation.sections.find((s) => s.key === "TINH_DUYEN");

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 space-y-4">
      {/* Sub-Navigation Tab Bar (giống mẫu) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-2 print:hidden">
        <div className="flex flex-wrap items-center gap-1 sm:gap-4">
          {(
            [
              { key: "OVERVIEW", label: "Lá Số Trọn Đời" },
              { key: "REPORT", label: "Luận Giải Chi Tiết (14 Phần)" },
              { key: "ANNUAL", label: `Xem Hạn Năm ${chart.annualCycle?.targetYear ?? 2026}` },
              { key: "AI", label: "Hỏi Trợ Lý AI" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`border-b-2 px-2 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "border-[#F0C45A] text-[#F0C45A]"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          href="/lap-la-so"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F0C45A] px-3 py-1.5 text-xs font-bold text-[#0B101B] transition hover:bg-[#F7D783]"
        >
          <PenSquare className="h-3.5 w-3.5" />
          Lập Lá Số Mới
        </Link>
      </div>

      {/* TAB 1: DASHBOARD 3 CỘT */}
      {activeTab === "OVERVIEW" && (
        <div className="grid gap-4 lg:grid-cols-12">
          {/* CỘT TRÁI (3 cols): Thông tin bản mệnh + Năng lượng + Mini AI */}
          <div className="space-y-4 lg:col-span-3">
            {/* Thông tin bản mệnh */}
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
                <User className="h-4 w-4 text-[#F0C45A]" />
                Thông Tin Bản Mệnh
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700/60 bg-[#182235] p-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0C45A]/20 text-[#F0C45A] font-bold">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-white">
                    {displayName}
                  </div>
                  <div className="text-xs text-slate-400">
                    {chart.yinYangLabel}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Âm lịch:</span>
                  <span className="font-medium text-white">
                    {String(chart.lunarDate.day).padStart(2, "0")}/
                    {String(chart.lunarDate.month).padStart(2, "0")}{" "}
                    {chart.yearCanName} {chart.yearChiName}
                  </span>
                </div>
                {chart.hourChiName && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Giờ sinh:</span>
                    <span className="font-medium text-white">
                      Giờ {chart.hourChiName}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Mệnh:</span>
                  <span className="font-medium text-[#F0C45A]">{chart.napAm.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cục:</span>
                  <span className="font-medium text-white">{chart.cuc.name}</span>
                </div>
                {chart.canLuong && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Cân lượng:</span>
                    <span className="font-medium text-white">
                      {chart.canLuong.luong} lượng {chart.canLuong.chi} chỉ
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Năng lượng lá số */}
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-slate-200">
                  <Zap className="h-4 w-4 text-[#F0C45A]" />
                  Năng Lượng Lá Số
                </span>
                <span className="text-[#F0C45A]">{avgScore}%</span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F0C45A] to-amber-300"
                  style={{ width: `${avgScore}%` }}
                />
              </div>

              <div className="grid grid-cols-4 gap-1 pt-1">
                <MiniRing
                  score={getScore("QUAN_LOC")}
                  color="#38BDF8"
                  icon={Briefcase}
                  label="Sự nghiệp"
                  onClick={() => openPalaceChapter("QUAN_LOC")}
                />
                <MiniRing
                  score={getScore("TAI_BACH")}
                  color="#F0C45A"
                  icon={Coins}
                  label="Tài lộc"
                  onClick={() => openPalaceChapter("TAI_BACH")}
                />
                <MiniRing
                  score={getScore("PHU_THE")}
                  color="#FB7185"
                  icon={Heart}
                  label="Tình duyên"
                  onClick={() => openPalaceChapter("PHU_THE")}
                />
                <MiniRing
                  score={getScore("TAT_ACH")}
                  color="#34D399"
                  icon={HeartPulse}
                  label="Sức khỏe"
                  onClick={() => openPalaceChapter("TAT_ACH")}
                />
              </div>
            </div>

            {/* Hỏi Trợ Lý Tử Vi AI mini */}
            <div className="glass-card rounded-2xl p-4 space-y-2.5 print:hidden">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
                  <MessageSquare className="h-4 w-4 text-[#F0C45A]" />
                  Hỏi Trợ Lý Tử Vi AI
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab("AI")}
                  className="text-[11px] text-[#F0C45A] hover:underline cursor-pointer"
                >
                  Mở rộng
                </button>
              </div>

              {miniAnswer && (
                <div className="max-h-36 overflow-y-auto rounded-xl border border-slate-700/60 bg-[#182235] p-2.5 text-[11px] leading-relaxed text-slate-200 whitespace-pre-line">
                  {miniAnswer}
                </div>
              )}

              <form onSubmit={handleMiniAsk} className="flex gap-1.5">
                <input
                  type="text"
                  value={miniQuestion}
                  onChange={(e) => setMiniQuestion(e.target.value)}
                  placeholder="Hôm nay nên làm gì?"
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0B101B] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-[#F0C45A] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={miniLoading || !miniQuestion.trim()}
                  className="rounded-xl bg-[#182235] border border-slate-700 px-3 py-2 text-[#F0C45A] hover:border-[#F0C45A] disabled:opacity-50 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* CỘT GIỮA (6 cols): Lưới 12 Cung */}
          <div className="lg:col-span-6">
            <TuViChartGrid chart={chart} compactMode />
          </div>

          {/* CỘT PHẢI (3 cols): Luận Giải & Lời Khuyên */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-4 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
                <PenSquare className="h-4 w-4 text-[#F0C45A]" />
                Luận Giải & Lời Khuyên
              </div>

              {/* 4 sub-tabs */}
              <div className="grid grid-cols-4 gap-1 border-b border-slate-700/60 pb-2 text-[11px]">
                {(
                  [
                    { k: "TONG_QUAN", l: "Tổng Quan" },
                    { k: "TAI_LOC", l: "Tài Lộc" },
                    { k: "HAN_NAM", l: "Hạn Năm" },
                    { k: "LOI_KHUYEN", l: "Lời Khuyên" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.k}
                    type="button"
                    onClick={() => setRightTab(t.k)}
                    className={`rounded-md py-1 text-center font-medium transition cursor-pointer ${
                      rightTab === t.k
                        ? "bg-[#182235] text-[#F0C45A] border border-[#F0C45A]/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {t.l}
                  </button>
                ))}
              </div>

              {rightTab === "TONG_QUAN" && (
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-[#F0C45A]/35 bg-[#F0C45A]/10 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#F0C45A]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Điểm Sáng Bản Mệnh {chart.annualCycle?.targetYear ?? 2026}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
                      {report.part14Annual.available
                        ? report.part14Annual.summary
                        : interpretation.sections[0]?.summary}
                    </p>
                  </div>

                  {[
                    {
                      key: "QUAN_LOC",
                      title: "Sự nghiệp",
                      desc: careerSec?.positives[0] ?? "Xem chi tiết cung Quan Lộc",
                      icon: Briefcase,
                      iconCls: "text-sky-400 bg-sky-500/15",
                    },
                    {
                      key: "TAI_BACH",
                      title: "Tài chính",
                      desc: financeSec?.positives[0] ?? "Xem chi tiết cung Tài Bạch",
                      icon: Coins,
                      iconCls: "text-[#F0C45A] bg-[#F0C45A]/15",
                    },
                    {
                      key: "PHU_THE",
                      title: "Tình duyên",
                      desc: loveSec?.positives[0] ?? "Xem chi tiết cung Phu Thê",
                      icon: Heart,
                      iconCls: "text-rose-400 bg-rose-500/15",
                    },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => openPalaceChapter(item.key)}
                      className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-700/60 bg-[#182235] p-3 text-left transition hover:border-[#F0C45A]/50 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconCls}`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white">{item.title}</div>
                          <div className="truncate text-[11px] text-slate-400">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                    </button>
                  ))}
                </div>
              )}

              {rightTab === "TAI_LOC" && (
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-3">
                    <div className="font-bold text-[#F0C45A]">Tài Bạch ({getScore("TAI_BACH")}/100)</div>
                    <p className="mt-1 text-[11px] leading-relaxed">{financeSec?.summary}</p>
                  </div>
                  <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-3">
                    <div className="font-bold text-sky-400">Quan Lộc ({getScore("QUAN_LOC")}/100)</div>
                    <p className="mt-1 text-[11px] leading-relaxed">{careerSec?.summary}</p>
                  </div>
                </div>
              )}

              {rightTab === "HAN_NAM" && (
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-3 space-y-1.5">
                    <div className="font-bold text-[#F0C45A]">{report.part14Annual.yearTheme}</div>
                    <p className="text-[11px]">{report.part14Annual.daiVanText}</p>
                    <p className="text-[11px]">{report.part14Annual.tieuVanText}</p>
                    <p className="text-[11px] text-emerald-300">{report.part14Annual.luuTuHoaText}</p>
                  </div>
                </div>
              )}

              {rightTab === "LOI_KHUYEN" && (
                <div className="space-y-2 text-[11px] text-slate-300">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
                    <div className="font-bold text-emerald-300 mb-1">Nên làm:</div>
                    {report.part14Annual.shouldDo.map((d, i) => (
                      <div key={i}>• {d}</div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3">
                    <div className="font-bold text-rose-300 mb-1">Nên tránh:</div>
                    {report.part14Annual.shouldAvoid.map((a, i) => (
                      <div key={i}>• {a}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0C45A] py-2.5 text-xs font-bold text-[#0B101B] transition hover:bg-[#F7D783] cursor-pointer"
                >
                  <FileDown className="h-4 w-4" />
                  Xuất PDF Lá Số Đầy Đủ
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#182235] py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#F0C45A]/50 cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copied ? "Đã copy link lá số!" : "Chia sẻ Link Lá Số"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LUẬN GIẢI 14 PHẦN (Master-Detail) */}
      {activeTab === "REPORT" && (
        <div className="grid gap-4 lg:grid-cols-12">
          <aside className="glass-card rounded-2xl p-4 lg:col-span-4 lg:sticky lg:top-20 lg:self-start max-h-[78vh] overflow-y-auto space-y-1">
            <div className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-[#F0C45A]">
              Mục Lục 14 Phần (Mở Khóa 100%)
            </div>
            <button
              type="button"
              onClick={() => setActivePartId("phan-1")}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                activePartId === "phan-1"
                  ? "bg-[#182235] text-[#F0C45A] border border-[#F0C45A]/40"
                  : "text-slate-300 hover:bg-[#182235]/60"
              }`}
            >
              <span>1. Luận giải tổng quan</span>
              <span className="text-[10px] text-slate-400">Thiên bàn</span>
            </button>

            {report.palaceChapters.map((ch) => {
              const id = `phan-${ch.palaceKey}`;
              const isSelected = activePartId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActivePartId(id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? "bg-[#182235] text-[#F0C45A] border border-[#F0C45A]/40"
                      : "text-slate-300 hover:bg-[#182235]/60"
                  }`}
                >
                  <span>
                    {ch.partNumber}. Cung {ch.palaceName}
                  </span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-[#F0C45A]">
                    {ch.score}đ
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setActivePartId("phan-14")}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                activePartId === "phan-14"
                  ? "bg-[#182235] text-[#F0C45A] border border-[#F0C45A]/40"
                  : "text-slate-300 hover:bg-[#182235]/60"
              }`}
            >
              <span>14. Luận năm & tháng</span>
              <span className="text-[10px] text-sky-400">Vận hạn</span>
            </button>
          </aside>

          <div className="lg:col-span-8">
            {activePartId === "phan-1" && (
              <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                <h2 className="font-serif-display text-2xl font-bold text-[#F0C45A]">
                  Phần 1: Luận Giải Tổng Quan & Điểm 12 Cung
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {report.part1Overview.thienBanBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-700/60 bg-[#182235] p-3.5"
                    >
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#F0C45A]">
                        {item.value}
                      </div>
                      <p className="mt-1 text-xs text-slate-300">
                        {item.explanation}
                      </p>
                    </div>
                  ))}
                </div>

                {report.part1Overview.palaceScorecard.length > 0 && (
                  <div className="grid gap-2 sm:grid-cols-3">
                    {report.part1Overview.palaceScorecard.map((p) => (
                      <button
                        key={p.palaceKey}
                        type="button"
                        onClick={() => setActivePartId(`phan-${p.palaceKey}`)}
                        className="flex items-center justify-between rounded-xl border border-slate-700/60 bg-[#182235] px-3 py-2 text-left text-xs hover:border-[#F0C45A]/60 cursor-pointer"
                      >
                        <div>
                          <div className="font-bold text-white">{p.palaceName}</div>
                          <div className="text-[10px] text-slate-400">{p.canChi}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-[#F0C45A]">{p.score}/100</div>
                          <div className="text-[10px] text-slate-400">{p.tier}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeChapter && (
              <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F0C45A]">
                      PHẦN {activeChapter.partNumber}
                    </span>
                    <h2 className="font-serif-display text-2xl font-bold text-white">
                      Cung {activeChapter.palaceName} ({activeChapter.canChi})
                    </h2>
                    <p className="mt-1 text-xs text-slate-300">
                      {activeChapter.definition}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#F0C45A]/40 bg-[#F0C45A]/10 px-4 py-2 text-center">
                    <div className="text-xl font-extrabold text-[#F0C45A]">
                      {activeChapter.score}/100
                    </div>
                    <div className="text-[10px] font-bold text-[#F0C45A]">
                      {activeChapter.tier}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeChapter.cards.map((card, i) => {
                    const b = RATING_BADGE[card.rating];
                    return (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-700/60 bg-[#182235] p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-white">
                            {card.title}
                          </h3>
                          <span
                            className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-bold ${b.cls}`}
                          >
                            {b.label}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {card.content}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activePartId === "phan-14" && (
              <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                <h2 className="font-serif-display text-2xl font-bold text-[#F0C45A]">
                  Phần 14: {report.part14Annual.yearTheme}
                </h2>
                <p className="text-sm text-slate-200">
                  {report.part14Annual.summary}
                </p>
                {report.part14Annual.available && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" /> Việc Nên Làm
                      </h3>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {report.part14Annual.shouldDo.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-rose-300">
                        <XCircle className="h-4 w-4" /> Việc Nên Tránh
                      </h3>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {report.part14Annual.shouldAvoid.map((a, i) => (
                          <li key={i}>• {a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VẬN HẠN NĂM */}
      {activeTab === "ANNUAL" && (
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
          <h2 className="font-serif-display text-2xl font-bold text-[#F0C45A]">
            {report.part14Annual.yearTheme}
          </h2>
          <p className="text-sm text-slate-200">{report.part14Annual.summary}</p>
          {report.part14Annual.available && (
            <>
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-4">
                  <div className="font-bold text-[#F0C45A]">Đại Vận</div>
                  <p className="mt-1 text-slate-300">{report.part14Annual.daiVanText}</p>
                </div>
                <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-4">
                  <div className="font-bold text-sky-400">Tiểu Vận & Thái Tuế</div>
                  <p className="mt-1 text-slate-300">{report.part14Annual.tieuVanText}</p>
                </div>
                <div className="rounded-xl border border-slate-700/60 bg-[#182235] p-4">
                  <div className="font-bold text-emerald-400">Lưu Tứ Hóa</div>
                  <p className="mt-1 text-slate-300">{report.part14Annual.luuTuHoaText}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {report.part14Annual.monthlyHighlights.map((m) => (
                  <div
                    key={m.month}
                    className="rounded-xl border border-slate-700/60 bg-[#182235] p-2.5 text-xs"
                  >
                    <div className="font-bold text-[#F0C45A]">Tháng {m.month}</div>
                    <div className="text-[11px] text-slate-300">
                      {m.palaceName} ({m.chiName})
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 4: HỎI TRỢ LÝ AI */}
      {activeTab === "AI" && <AiChatPanel chart={chart} />}
    </div>
  );
}
