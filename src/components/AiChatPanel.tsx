"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import type { TuViChartResult } from "@tuvi-engine/types";

interface MessageItem {
  role: "user" | "assistant";
  content: string;
  provider?: string;
}

const SUGGESTED_QUESTIONS = [
  "Tổng quan lá số của tôi có điểm gì nổi bật?",
  "Công danh và sự nghiệp của tôi có xu hướng thế nào?",
  "Tài chính và cách quản lý tiền bạc cần lưu ý gì?",
  "Vận trình năm nay có biến động gì đáng chú ý?",
];

export function AiChatPanel({ chart }: { chart: TuViChartResult }) {
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      role: "assistant",
      content:
        "Xin chào! Tôi là Trợ lý luận giải MỆNH BÀN. Mọi câu trả lời đều bám sát dữ liệu cung và sao đã tính trên lá số của bạn. Bạn muốn hỏi về khía cạnh nào?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendQuestion = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || loading) return;

    const nextMessages: MessageItem[] = [...messages, { role: "user", content: q }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/tuvi/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chart,
          question: q,
          history: nextMessages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await res.json()) as {
        answer?: string;
        provider?: string;
        error?: string;
      };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer ?? data.error ?? "Không nhận được phản hồi.",
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Không thể kết nối máy chủ trợ lý lúc này. Vui lòng thử lại.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-2xl font-bold gradient-text-genz">
              Trợ Lý AI Luận Giải Lá Số
            </h2>
            <p className="text-xs text-slate-400">
              Chỉ đối chiếu trên JSON lá số đã xác thực — không tự suy diễn vị trí sao.
            </p>
          </div>
        </div>
      </div>

      {/* Gợi ý câu hỏi nhanh */}
      <div className="mb-4 flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendQuestion(q)}
            disabled={loading}
            className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/25 bg-[#0B132B] px-3 py-1 text-[11px] text-[#A9B4C9] transition hover:border-[#D4AF37] hover:text-[#F5F1E6] cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            {q}
          </button>
        ))}
      </div>

      {/* Khung hội thoại */}
      <div className="max-h-80 space-y-3 overflow-y-auto rounded-xl border border-[#D4AF37]/15 bg-[#0B132B]/80 p-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                msg.role === "user"
                  ? "bg-[#D4AF37] text-[#0B132B] font-medium"
                  : "border border-[#D4AF37]/20 bg-[#131F3F] text-[#F5F1E6]"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-xs italic text-[#A9B4C9]">
            Đang đối chiếu dữ liệu lá số...
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="mt-3 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Đặt câu hỏi về cung Mệnh, sự nghiệp, tài chính, vận hạn..."
          className="flex-1 rounded-xl border border-[#D4AF37]/25 bg-[#0B132B] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder-[#A9B4C9]/50 focus:border-[#D4AF37] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#0B132B] transition hover:bg-[#E6C766] disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Gửi
        </button>
      </form>
    </section>
  );
}
