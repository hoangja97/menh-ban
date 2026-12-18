import { Compass, Lock, ShieldCheck } from "lucide-react";

export default function VeChungToiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <div className="border-b border-[#D4AF37]/20 pb-6">
        <span className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
          Về MỆNH BÀN
        </span>
        <h1 className="font-serif-display mt-2 text-3xl font-bold text-[#F5F1E6] sm:text-4xl">
          Minh bạch thuật toán — Tôn trọng quyền riêng tư
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A9B4C9]">
          <strong className="text-[#F5F1E6]">MỆNH BÀN</strong> được xây dựng như một nền tảng tra cứu và chiêm nghiệm văn hóa Tử Vi Đẩu Số theo hướng hiện đại, chuẩn hóa dữ liệu và nói không với mê tín dị đoan.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          {
            icon: Compass,
            title: "Chuẩn hóa Nam Phái",
            desc: "Áp dụng bộ đổi lịch Âm Dương Việt Nam chuẩn UTC+7 (TS. Hồ Ngọc Đức) và quy chuẩn an sao theo Tử Vi Đẩu Số Tân Biên.",
          },
          {
            icon: ShieldCheck,
            title: "Không giả lập dữ liệu",
            desc: "Khi thiếu giờ sinh, hệ thống từ chối đoán bừa 12 cung; cảnh báo rõ giờ giáp ranh (±15 phút) và giờ Dạ Tý.",
          },
          {
            icon: Lock,
            title: "Quyền riêng tư",
            desc: "Tên hiển thị là tùy chọn. Dữ liệu ngày giờ sinh được xử lý trực tiếp để lập lá số và không chia sẻ ra bên ngoài.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#131F3F]/80 p-5"
          >
            <item.icon className="h-6 w-6 text-[#D4AF37]" />
            <h2 className="font-serif-display mt-3 text-xl font-semibold text-[#F5F1E6]">
              {item.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A9B4C9]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
