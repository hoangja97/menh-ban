"use client";

import { Bot, Loader2, Send, ShieldCheck, Sparkles, User } from "lucide-react";
import { useState } from "react";
import { AiChatMessage } from "@/lib/tuvi/types";

interface AiAssistantPanelProps {
  chartId: string;
  initialMessages: AiChatMessage[];
}

const SUGGESTED_QUESTIONS = [
  "Giải thích cung Mệnh và điểm mạnh nổi bật trên lá số của tôi",
  "Cung Quan Lộc và công danh sự nghiệp của tôi có gì đáng chú ý?",
  "Tình duyên và cung Phu Thê trên lá số nói lên điều gì?",
  "Phân biệt Đại vận, Tiểu vận và Lưu niên năm nay của tôi",
  "Tứ Hóa và Tuần Triệt trên lá số nằm ở đâu, ý nghĩa dễ hiểu là gì?",
];

export function AiAssistantPanel({
  chartId,
  initialMessages,
}: AiAssistantPanelProps) {
  const [messages, setMessages] = useState<AiChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendQuestion(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setLoading(true);
    setError(null);
    setInput("");

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chartId, question: q }),
      });
      const data = (await res.json()) as {
        userMessage?: AiChatMessage;
        assistantMessage?: AiChatMessage;
        error?: string;
      };
      if (!res.ok || !data.userMessage || !data.assistantMessage) {
        setError(data.error ?? "Không thể gửi câu hỏi tới Trợ lý.");
        return;
      }
      setMessages((prev) => [...prev, data.userMessage!, data.assistantMessage!]);
    } catch {
      setError("Lỗi kết nối tới máy chủ Trợ lý AI.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="celestial-card flex flex-col rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
            <Bot className="h-4 w-4" />
            Trợ lý AI luận giải — MỆNH BÀN
          </div>
          <h3 className="font-serif-display mt-1 text-xl font-bold text-[#f4f1ea]">
            Hỏi đáp trực tiếp trên dữ liệu lá số của bạn
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          Khóa chặt dữ liệu sao đã tính — không tự bịa vị trí sao
        </div>
      </div>

      {/* Câu hỏi gợi ý */}
      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={loading}
            onClick={() => void sendQuestion(q)}
            className="rounded-full border border-[#d4af37]/30 bg-[#0b1222] px-3 py-1.5 text-xs text-[#e8cf7a] transition hover:border-[#d4af37] hover:bg-[#d4af37]/15 disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Khung hội thoại */}
      <div className="mt-5 min-h-[300px] max-h-[500px] space-y-4 overflow-y-auto rounded-xl border border-white/10 bg-[#080d1a]/80 p-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-12 text-center">
            <Sparkles className="h-8 w-8 text-[#d4af37]/70" />
            <p className="mt-3 max-w-md text-sm text-[#cbd5e1]">
              Hãy chọn một câu hỏi gợi ý bên trên hoặc đặt câu hỏi về bất kỳ cung, ngôi sao hay
              thuật ngữ tử vi nào trên lá số của bạn.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#141e36] text-[#e8cf7a]">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-[#d4af37] font-medium text-[#080d1a]"
                    : "border border-white/10 bg-[#131d34] text-[#e6e9f2]"
                }`}
              >
                {msg.content}
                {msg.role === "assistant" && (
                  <div className="mt-2 border-t border-white/10 pt-1.5 text-[10px] text-[#8f9bb6]">
                    Nguồn xử lý: {msg.provider} • Dựa trên dữ liệu lá số đã tính toán
                  </div>
                )}
              </div>
              {msg.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#f4f1ea]">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#e8cf7a]">
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang đối chiếu dữ liệu 12 cung và soạn câu trả lời dễ hiểu...
          </div>
        )}
      </div>

      {error && (
        <div className="mt-3 rounded-lg border border-rose-500/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-200">
          {error}
        </div>
      )}

      {/* Ô nhập câu hỏi */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendQuestion(input);
        }}
        className="mt-4 flex gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập câu hỏi về sao, cung, công danh, tài chính, tình duyên..."
          maxLength={1200}
          className="input-celestial flex-1 px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          Gửi
        </button>
      </form>
    </div>
  );
}
