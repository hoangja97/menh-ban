import Link from "next/link";
import { Compass, Layers, Sparkles, Star } from "lucide-react";

const MAJOR_STARS = [
  { name: "Tử Vi", group: "Đế Tinh", element: "Thổ", note: "Lãnh đạo, bao quát, trọng thể diện và nguyên tắc." },
  { name: "Thiên Cơ", group: "Mưu Sĩ", element: "Mộc", note: "Linh hoạt, phân tích nhanh, thích nghi cao." },
  { name: "Thái Dương", group: "Quý Tinh", element: "Hỏa", note: "Minh bạch, nhiệt huyết, hướng ngoại và cống hiến." },
  { name: "Vũ Khúc", group: "Tài Tinh", element: "Kim", note: "Kỷ luật, thực tế, quyết đoán và quản trị tài chính." },
  { name: "Thiên Đồng", group: "Phúc Tinh", element: "Thủy", note: "Ôn hòa, giàu cảm xúc, dung hòa và yêu nghệ thuật." },
  { name: "Liêm Trinh", group: "Tù/Quyền Tinh", element: "Hỏa", note: "Nguyên tắc, cá tính mạnh, sắc sảo trong công việc." },
  { name: "Thiên Phủ", group: "Kho Tinh", element: "Thổ", note: "Điềm đạm, tích lũy, bảo toàn thành quả vững chắc." },
  { name: "Thái Âm", group: "Phú Tinh", element: "Thủy", note: "Tinh tế, nội tâm sâu, giỏi hoạch định dài hạn." },
  { name: "Tham Lang", group: "Đào Hoa / Dục Tinh", element: "Thủy", note: "Đa tài, giao tiếp tốt, khát vọng trải nghiệm." },
  { name: "Cự Môn", group: "Ám Tinh", element: "Thủy", note: "Sắc sảo ngôn từ, phản biện và nghiên cứu chuyên sâu." },
  { name: "Thiên Tướng", group: "Ấn Tinh", element: "Thủy", note: "Chuẩn mực, công bằng, đáng tin trong điều phối." },
  { name: "Thiên Lương", group: "Ấm Tinh", element: "Mộc", note: "Hướng thiện, điềm tĩnh, che chở và giàu kinh nghiệm." },
  { name: "Thất Sát", group: "Tướng Tinh", element: "Kim", note: "Độc lập, dứt khoát, bản lĩnh trước nghịch cảnh." },
  { name: "Phá Quân", group: "Hao Tinh", element: "Thủy", note: "Đột phá, cải cách, sẵn sàng làm mới bản thân." },
];

export default function KhamPhaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF37]/20 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" /> Khám phá Tử Vi Đẩu Số
          </span>
          <h1 className="font-serif-display mt-2 text-3xl font-bold text-[#F5F1E6] sm:text-4xl">
            Cấu trúc 14 Chính Tinh & Hệ Thống 12 Cung
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A9B4C9]">
            Tổng quan trực quan về hai vòng sao chủ đạo (Vòng Tử Vi & Vòng Thiên Phủ) cùng cách 12 cung phối hợp theo Tam Hợp và Xung Chiếu.
          </p>
        </div>
        <Link
          href="/lap-la-so"
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0B132B] transition hover:bg-[#E6C766]"
        >
          <Compass className="h-4 w-4" />
          Lập lá số của bạn
        </Link>
      </div>

      {/* 14 Chính Tinh */}
      <section>
        <div className="mb-4 flex items-center gap-2 text-[#D4AF37]">
          <Star className="h-5 w-5" />
          <h2 className="font-serif-display text-2xl font-bold">14 Chính Tinh</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAJOR_STARS.map((star) => (
            <div
              key={star.name}
              className="rounded-xl border border-[#D4AF37]/25 bg-[#131F3F]/80 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif-display text-xl font-bold text-[#D4AF37]">
                  {star.name}
                </h3>
                <span className="rounded-full border border-[#D4AF37]/30 bg-[#0B132B] px-2.5 py-0.5 text-[11px] text-[#A9B4C9]">
                  {star.element} · {star.group}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A9B4C9]">
                {star.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tam Hợp & Xung Chiếu */}
      <section className="rounded-2xl border border-[#D4AF37]/25 bg-[#131F3F]/70 p-6">
        <div className="flex items-center gap-2 text-[#D4AF37]">
          <Layers className="h-5 w-5" />
          <h2 className="font-serif-display text-2xl font-bold">
            Nguyên tắc Tam Hợp & Xung Chiếu
          </h2>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm text-[#A9B4C9]">
          <div className="rounded-xl border border-[#D4AF37]/15 bg-[#0B132B]/70 p-4">
            <h3 className="font-semibold text-[#F5F1E6]">Tam Hợp (+4, +8 cung)</h3>
            <p className="mt-1.5 text-xs leading-relaxed">
              Ví dụ: Mệnh – Tài Bạch – Quan Lộc tạo thành tam giác cốt lõi phản ánh năng lực cá nhân, dòng tiền và sự nghiệp hỗ trợ lẫn nhau.
            </p>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/15 bg-[#0B132B]/70 p-4">
            <h3 className="font-semibold text-[#F5F1E6]">Xung Chiếu (+6 cung)</h3>
            <p className="mt-1.5 text-xs leading-relaxed">
              Cung đối diện trực tiếp (ví dụ: Mệnh ↔ Thiên Di, Phu Thê ↔ Quan Lộc) thể hiện tương tác giữa nội tại và môi trường bên ngoài.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
