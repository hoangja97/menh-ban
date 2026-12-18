"use client";

import { Loader2, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { StarGlossaryEntry } from "@/lib/data/starCatalog";
import { ELEMENT_LABELS } from "@/lib/tuvi/constants";

interface ExploreStarDirectoryProps {
  stars: StarGlossaryEntry[];
}

export function ExploreStarDirectory({ stars }: ExploreStarDirectoryProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [creatingDemo, setCreatingDemo] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stars.filter((s) => {
      const matchesCat =
        categoryFilter === "all" ||
        (categoryFilter === "chinh" && s.category.includes("Chính tinh")) ||
        (categoryFilter === "tuhoa" && s.category.includes("Tứ Hóa")) ||
        (categoryFilter === "cat" && s.category.includes("Cát")) ||
        (categoryFilter === "sat" && s.category.includes("Sát"));
      const matchesQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.archetype.toLowerCase().includes(q) ||
        s.plainMeaning.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [stars, query, categoryFilter]);

  async function openVerifiedSampleChart() {
    setCreatingDemo(true);
    try {
      const res = await fetch("/api/charts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: "Lá số mẫu kiểm chứng (Giáp Tý 1984)",
          gender: "male",
          calendarType: "lunar",
          year: 1984,
          month: 1,
          day: 1,
          hour: 0,
          minute: 30,
          hourStatus: "exact",
          timezoneOffset: 7,
          birthPlace: "Hà Nội",
          viewYear: new Date().getFullYear(),
          persist: true,
        }),
      });
      const data = (await res.json()) as { id?: string };
      if (res.ok && data.id) {
        router.push(`/la-so/${data.id}`);
      }
    } finally {
      setCreatingDemo(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Banner mở lá số mẫu kiểm chứng */}
      <div className="celestial-card flex flex-col items-start justify-between gap-4 rounded-2xl p-6 md:flex-row md:items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
            TRẢI NGHIỆM NHANH KHÔNG CẦN NHẬP LIỆU
          </div>
          <h2 className="font-serif-display mt-1 text-xl font-bold text-[#f4f1ea]">
            Mở lá số mẫu kiểm chứng Nam Phái (Nam — mùng 1 Tết Giáp Tý 1984, giờ Tý)
          </h2>
          <p className="mt-1 text-xs text-[#aeb8ce]">
            Lá số đối chiếu chuẩn: Hải Trung Kim • Hỏa Lục Cục • Mệnh Thân đồng cung tại Bính Dần •
            Tử Vi tại Dậu • Thiên Phủ tại Mùi.
          </p>
        </div>
        <button
          type="button"
          disabled={creatingDemo}
          onClick={() => void openVerifiedSampleChart()}
          className="btn-gold inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm"
        >
          {creatingDemo ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Xem lá số mẫu
        </button>
      </div>

      {/* Từ điển sao tương tác */}
      <div>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif-display text-2xl font-bold text-[#f4f1ea]">
              Từ điển 14 Chính tinh &amp; Phụ tinh trọng yếu
            </h2>
            <p className="mt-1 text-xs text-[#aeb8ce]">
              Tra cứu ý nghĩa hiện đại, dễ hiểu của các ngôi sao phổ biến trên lá số Tử Vi Đẩu Số.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8f9bb6]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên sao (VD: Tử Vi, Hóa Kỵ...)"
              className="input-celestial w-full py-2 pr-3 pl-9 text-xs"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: "all", label: `Tất cả (${stars.length})` },
            { id: "chinh", label: "14 Chính tinh" },
            { id: "tuhoa", label: "Tứ Hóa" },
            { id: "cat", label: "Cát tinh" },
            { id: "sat", label: "Lục Sát tinh" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                categoryFilter === cat.id
                  ? "border-[#d4af37] bg-[#d4af37] text-[#080d1a]"
                  : "border-white/15 bg-[#10182b] text-[#cbd5e1] hover:border-[#d4af37]/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((star) => (
            <div key={star.id} className="celestial-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className={`font-serif-display text-lg font-bold el-${star.element}`}>
                    {star.name}
                  </h3>
                  <div className="text-[11px] text-[#8f9bb6]">{star.category}</div>
                </div>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-[#cbd5e1]">
                  Hành {ELEMENT_LABELS[star.element]}
                </span>
              </div>
              <div className="mt-2.5 text-xs font-semibold text-[#e8cf7a]">
                {star.archetype}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">
                {star.plainMeaning}
              </p>
              <div className="mt-3 space-y-1 border-t border-white/10 pt-2.5 text-[11px]">
                <div className="text-emerald-200/90">
                  <strong>Tích cực:</strong> {star.strengths}
                </div>
                <div className="text-amber-200/90">
                  <strong>Lưu ý:</strong> {star.cautions}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
