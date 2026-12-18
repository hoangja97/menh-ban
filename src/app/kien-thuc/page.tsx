import { ArrowRight, BookOpen, Clock } from "lucide-react";
import Link from "next/link";
import { KNOWLEDGE_ARTICLES } from "@/lib/data/knowledgeArticles";

export const metadata = {
  title: "Thư viện Kiến thức Tử Vi — MỆNH BÀN",
  description:
    "Hệ thống bài viết nhập môn và chuyên sâu về Tử Vi Đẩu Số: Ngũ hành, Thiên Can Địa Chi, Âm Dương, 12 Cung, 14 Chính tinh, Phụ tinh, Đại vận – Tiểu vận và cách đọc lá số.",
};

export default function KnowledgeIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
          <BookOpen className="h-3.5 w-3.5" />
          THƯ VIỆN KIẾN THỨC TỬ VI
        </div>
        <h1 className="font-serif-display mt-2 text-3xl font-bold text-[#f4f1ea] sm:text-4xl">
          Học Tử Vi Đẩu Số bài bản &amp; dễ hiểu
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#aeb8ce]">
          Tổng hợp {KNOWLEDGE_ARTICLES.length} chuyên đề nền tảng có ví dụ minh họa và bảng đối
          chiếu trực quan — giúp bạn hiểu bản chất văn hóa, cấu trúc lá số và tự đọc lá số của
          chính mình.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {KNOWLEDGE_ARTICLES.map((article, idx) => (
          <Link
            key={article.slug}
            href={`/kien-thuc/${article.slug}`}
            className="celestial-card celestial-card-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-0.5 font-medium text-[#e8cf7a]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#8f9bb6]">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTimeMinutes} phút
                </span>
              </div>

              <div className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-[#8f9bb6]">
                Bài {String(idx + 1).padStart(2, "0")} • {article.visualBadge}
              </div>
              <h2 className="font-serif-display mt-1.5 text-xl font-bold text-[#f4f1ea]">
                {article.title}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#aeb8ce]">
                {article.summary}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e8cf7a]">
              Đọc chi tiết <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
