import { ArrowLeft, ArrowRight, Clock, Lightbulb, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getKnowledgeArticleBySlug,
  KNOWLEDGE_ARTICLES,
} from "@/lib/data/knowledgeArticles";

export function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getKnowledgeArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const index = KNOWLEDGE_ARTICLES.findIndex((a) => a.slug === slug);
  const prevArticle = index > 0 ? KNOWLEDGE_ARTICLES[index - 1] : null;
  const nextArticle =
    index < KNOWLEDGE_ARTICLES.length - 1 ? KNOWLEDGE_ARTICLES[index + 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/kien-thuc"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e8cf7a] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại Thư viện kiến thức
      </Link>

      <article className="celestial-card mt-5 rounded-2xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full border border-[#d4af37]/35 bg-[#d4af37]/15 px-3 py-1 font-semibold text-[#f3e09f]">
            {article.category}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[#cbd5e1]">
            {article.visualBadge}
          </span>
          <span className="inline-flex items-center gap-1 text-[#8f9bb6]">
            <Clock className="h-3.5 w-3.5" />
            {article.readTimeMinutes} phút đọc
          </span>
        </div>

        <h1 className="font-serif-display mt-5 text-3xl font-bold leading-tight text-[#f4f1ea] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#aeb8ce]">
          {article.summary}
        </p>

        <div className="mt-8 space-y-7 border-t border-white/10 pt-8">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif-display text-xl font-bold text-[#e8cf7a]">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-7 text-[#e6e9f2]">
                {sec.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bảng tra cứu nhanh nếu có */}
        {article.quickTable && (
          <div className="mt-8 overflow-x-auto rounded-xl border border-white/12 bg-[#080d1a]/80">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 bg-[#121a2f] text-[#e8cf7a]">
                <tr>
                  {article.quickTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-[#cbd5e1]">
                {article.quickTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 ${cIdx === 0 ? "font-semibold text-[#f4f1ea]" : ""}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Ví dụ minh họa */}
        <div className="mt-8 rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#f3e09f]">
            <Lightbulb className="h-4 w-4" />
            {article.example.title}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#f4f1ea]/90">
            {article.example.content}
          </p>
        </div>

        {/* CTA thực hành trên lá số */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#080d1a]/70 p-5 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-semibold text-[#f4f1ea]">
              Áp dụng ngay kiến thức vừa đọc vào lá số của bạn
            </div>
            <p className="mt-1 text-xs text-[#aeb8ce]">
              Lập lá số miễn phí và bấm vào từng cung để quan sát trực tiếp 14 Chính tinh &amp; Tam
              phương tứ chính.
            </p>
          </div>
          <Link
            href="/lap-la-so"
            className="btn-gold inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Lập lá số ngay
          </Link>
        </div>
      </article>

      {/* Điều hướng bài trước / bài sau */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {prevArticle ? (
          <Link
            href={`/kien-thuc/${prevArticle.slug}`}
            className="celestial-card celestial-card-hover rounded-xl p-4"
          >
            <div className="text-[11px] text-[#8f9bb6]">← Bài trước</div>
            <div className="mt-1 text-sm font-semibold text-[#f4f1ea]">
              {prevArticle.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextArticle && (
          <Link
            href={`/kien-thuc/${nextArticle.slug}`}
            className="celestial-card celestial-card-hover rounded-xl p-4 text-right"
          >
            <div className="inline-flex items-center gap-1 text-[11px] text-[#8f9bb6]">
              Bài tiếp theo <ArrowRight className="h-3 w-3" />
            </div>
            <div className="mt-1 text-sm font-semibold text-[#f4f1ea]">
              {nextArticle.title}
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
