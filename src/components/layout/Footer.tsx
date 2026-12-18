import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-[#d4af37]/15 bg-[#060a14]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="font-serif-display text-lg font-bold tracking-[0.16em] text-[#e8cf7a]">
              MỆNH BÀN
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#aeb8ce]">
              Nền tảng tra cứu và chiêm nghiệm Tử Vi Đẩu Số phương Đông hiện đại.
              Thuật toán minh bạch theo Nam Phái, không phán đoán định mệnh tuyệt đối,
              tôn trọng quyền riêng tư dữ liệu cá nhân.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#121a2f] px-3 py-1.5 text-xs text-[#e8cf7a]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Tham khảo văn hóa &amp; tự nhận thức — không thay thế tư vấn y tế/pháp lý
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e8cf7a]">
              Khám phá
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#aeb8ce]">
              <li>
                <Link href="/lap-la-so" className="hover:text-[#f4f1ea]">
                  Lập lá số cá nhân
                </Link>
              </li>
              <li>
                <Link href="/kham-pha" className="hover:text-[#f4f1ea]">
                  Khám phá &amp; Từ điển sao
                </Link>
              </li>
              <li>
                <Link href="/kien-thuc" className="hover:text-[#f4f1ea]">
                  Thư viện kiến thức Tử Vi
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="hover:text-[#f4f1ea]">
                  Phương pháp luận &amp; Quy tắc
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e8cf7a]">
              Liên hệ &amp; Quyền riêng tư
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#aeb8ce]">
              <li>
                <Link href="/ve-chung-toi#quyen-rieng-tu" className="hover:text-[#f4f1ea]">
                  Chính sách quyền riêng tư
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi#dieu-khoan" className="hover:text-[#f4f1ea]">
                  Điều khoản sử dụng
                </Link>
              </li>
              <li className="text-xs text-[#7f8ba6]">
                Email hỗ trợ: lienhe@menhban.vn (minh họa)
              </li>
              <li className="text-xs text-[#7f8ba6]">
                Múi giờ mặc định: Việt Nam (UTC+7)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7f8ba6] sm:flex-row">
          <p>© {new Date().getFullYear()} MỆNH BÀN. Thiết kế cho trải nghiệm tra cứu tỉnh táo &amp; minh bạch.</p>
          <p>Hệ quy chiếu: Tử Vi Đẩu Số Nam Phái • Âm lịch thiên văn Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}
