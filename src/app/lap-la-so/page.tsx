import { AlertCircle, CheckCircle2, Shield } from "lucide-react";
import { BirthChartForm } from "@/components/form/BirthChartForm";

export const metadata = {
  title: "Lập lá số Tử Vi — MỆNH BÀN",
  description:
    "Nhập ngày giờ sinh Dương lịch hoặc Âm lịch, múi giờ và mức độ chắc chắn giờ sinh để lập lá số Tử Vi Đẩu Số Nam Phái chính xác.",
};

export default function CreateChartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
          BỘ MÁY TỬ VI ĐẨU SỐ NAM PHÁI
        </div>
        <h1 className="font-serif-display mt-2 text-3xl font-bold text-[#f4f1ea] sm:text-4xl">
          Lập lá số cá nhân
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#aeb8ce]">
          Điền thông tin thời điểm sinh bên dưới. Hệ thống sẽ chuyển đổi lịch thiên văn chuẩn theo
          múi giờ nơi sinh, kiểm tra tính hợp lệ của năm nhuận và hiển thị bước xác nhận trước khi
          an 12 cung.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="celestial-card rounded-2xl p-6 sm:p-7">
            <BirthChartForm variant="full" />
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="celestial-card rounded-2xl p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#e8cf7a]">
              <CheckCircle2 className="h-4 w-4" />
              Lưu ý để lá số chính xác nhất
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#cbd5e1]">
              <li>
                • <strong>Giờ sinh:</strong> Trong Tử Vi, mỗi 2 giờ đồng hồ ứng với một Địa Chi
                (Tý, Sửu, Dần...). Nếu sinh sát ranh giới giờ lẻ (ví dụ 00:55 hoặc 23:05), hãy chọn
                &ldquo;Không chắc chắn giờ sinh&rdquo; để đối chiếu hai khung giờ liền kề.
              </li>
              <li>
                • <strong>Khung giờ Dạ Tý (23:00 – 23:59):</strong> Theo quy ước Nam Phái chuẩn,
                23:00 trở đi tính là giờ Tý của ngày Âm lịch hôm sau; hệ thống sẽ hiển thị thông báo
                minh bạch khi áp dụng.
              </li>
              <li>
                • <strong>Sinh ở nước ngoài:</strong> Hãy chọn đúng múi giờ địa phương nơi sinh để
                chuyển đổi điểm Sóc Âm lịch chính xác.
              </li>
            </ul>
          </div>

          <div className="celestial-card rounded-2xl p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <AlertCircle className="h-4 w-4" />
              Khi bạn không nhớ giờ sinh
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#aeb8ce]">
              Hệ thống không bao giờ giấu thiếu sót dữ liệu. Nếu bạn chọn &ldquo;Không nhớ giờ
              sinh&rdquo;, lá số sẽ gắn cảnh báo rõ ràng và cho phép bạn thử đối chiếu từng khung
              giờ trong 12 Địa Chi để kiểm nghiệm.
            </p>
          </div>

          <div className="celestial-card rounded-2xl p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <Shield className="h-4 w-4" />
              Cam kết quyền riêng tư
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#aeb8ce]">
              Bạn không cần nhập họ tên thật. Mọi lá số đã lập đều có nút xóa vĩnh viễn ngay trên
              trang chi tiết để xóa sạch bản ghi và lịch sử hỏi đáp khỏi cơ sở dữ liệu.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
