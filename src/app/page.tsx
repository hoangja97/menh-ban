import Link from "next/link";
import { BookOpen, Compass, ShieldCheck, Sparkles, Wrench, Zap } from "lucide-react";
import { BirthInputForm } from "@/components/BirthInputForm";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14 space-y-14">
      {/* Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1.5 text-xs font-semibold text-violet-200">
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
            Tử Vi Gen Z · 100% Free & Mở Khóa Toàn Bộ
          </span>

          <h1 className="font-serif-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl">
            Check vibe lá số,{" "}
            <span className="gradient-text-genz">hiểu mình cực sâu</span>
          </h1>

          <p className="text-base leading-relaxed text-slate-300">
            <strong className="text-white">MỆNH BÀN</strong> kết hợp thuật toán Nam Phái chuẩn UTC+7 cùng giao diện Bento hiện đại, mở khóa toàn bộ <strong className="text-amber-300">14 phần luận giải chi tiết</strong>, điểm số 12 cung và trợ lý AI — không paywall, không mê tín.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/la-so?gender=MALE&calendarType=SOLAR&year=1990&month=1&day=27&hour=0&minute=30&timeCertainty=EXACT&targetYear=2026&name=M%E1%BA%ABu%20Canh%20Ng%E1%BB%8D"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition hover:scale-[1.02]"
            >
              <Zap className="h-4 w-4" />
              Xem lá số mẫu ngay
            </Link>
            <Link
              href="/cong-cu"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.1]"
            >
              <Wrench className="h-4 w-4 text-cyan-300" />
              Cân xương & Đổi lịch
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-slate-400">
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
              ✓ 14 Chính tinh + Phụ tinh
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
              ✓ Tuần / Triệt / Tứ Hóa
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
              ✓ Luận 14 phần + AI Chat
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <BirthInputForm compact />
        </div>
      </section>

      {/* Bento Feature Grid */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Compass,
            badge: "ENGINE CHUẨN",
            color: "from-violet-500/20 to-indigo-500/10 border-violet-400/25",
            iconColor: "text-violet-300",
            title: "An sao chuẩn UTC+7",
            desc: "Đủ 14 Chính tinh, Miếu/Vượng/Đắc/Hãm, Phụ tinh, Tuần/Triệt, Vòng Tràng Sinh và Đại vận / Tiểu vận / Lưu niên.",
          },
          {
            icon: ShieldCheck,
            badge: "MỞ KHÓA 100%",
            color: "from-fuchsia-500/20 to-pink-500/10 border-fuchsia-400/25",
            iconColor: "text-fuchsia-300",
            title: "Không che điểm, không VIP",
            desc: "Mở khóa toàn bộ điểm số 12/12 cung, 14 chương diễn giải chi tiết, cách cục và xuất PDF hoàn chỉnh.",
          },
          {
            icon: BookOpen,
            badge: "GEN Z VIBE",
            color: "from-cyan-500/20 to-emerald-500/10 border-cyan-400/25",
            iconColor: "text-cyan-300",
            title: "Dễ hiểu, không định mệnh",
            desc: "Giải thích thuật ngữ cổ truyền bằng ngôn ngữ gần gũi, phục vụ tự khám phá và lên kế hoạch cá nhân.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className={`rounded-3xl border bg-gradient-to-br ${item.color} p-6 backdrop-blur-xl transition hover:-translate-y-0.5`}
          >
            <div className="flex items-center justify-between">
              <item.icon className={`h-6 w-6 ${item.iconColor}`} />
              <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-slate-300">
                {item.badge}
              </span>
            </div>
            <h3 className="font-serif-display mt-4 text-xl font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Widget 13 Công cụ mở khóa */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
            Miễn phí · Không giới hạn lượt
          </span>
          <h2 className="font-serif-display text-2xl font-bold text-white">
            13 Công Cụ Tử Vi, Xem Ngày Tốt & Xem Tuổi
          </h2>
          <p className="text-xs text-slate-300">
            Lịch ngày tốt, Đổi ngày âm dương, Xuất hành, Cưới hỏi, Mua nhà, Khai trương, Khởi công, Nhập trạch, Ký hợp đồng, Mua tài sản, Tuổi vợ chồng, Tuổi làm nhà & Cân xương tính số.
          </p>
        </div>
        <Link
          href="/cong-cu"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-[1.02]"
        >
          <Wrench className="h-4 w-4" />
          Mở 13 Công Cụ Ngay
        </Link>
      </section>
    </div>
  );
}
