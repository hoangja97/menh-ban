# MỆNH BÀN — Website Tra cứu & Luận giải Tử Vi Phương Đông

Nền tảng tra cứu văn hóa và chiêm nghiệm cá nhân dựa trên hệ thống **Tử Vi Đẩu Số Nam Phái (Vân Đằng Thái Thứ Lang)** và thuật toán **Âm lịch thiên văn Việt Nam (Jean Meeus / TS. Hồ Ngọc Đức)**.

## Kiến trúc & Các module chính

- `src/lib/calendar/lunar.ts` — Chuyển đổi Dương lịch ↔ Âm lịch thiên văn (1900–2100), hỗ trợ chính xác năm nhuận và múi giờ tùy chỉnh.
- `src/lib/calendar/birthInput.ts` — Kiểm tra đầu vào, xử lý Dạ Tý (23:00–23:59), cảnh báo khi thiếu hoặc không chắc chắn giờ sinh.
- `src/lib/tuvi/` — Bộ máy tính toán Tử Vi tách module độc lập:
  - `constants.ts` — 10 Thiên Can, 12 Địa Chi, 60 Lục Thập Hoa Giáp Nạp Âm, Ngũ Hành Cục.
  - `palaces.ts` — An Cung Mệnh, Cung Thân, 12 Cung chức, Ngũ Hổ Độn & tuổi Đại vận.
  - `mainStars.ts` — An 14 Chính tinh + độ sáng Miếu/Vượng/Đắc/Bình/Hãm.
  - `auxStars.ts` — Vòng Thái Tuế (12 sao), Lộc Tồn – Kình/Đà – Vòng Bác Sĩ (12 sao), Vòng Tràng Sinh (12 sao), Lục Cát, Lục Sát, Tứ Hóa, phụ tinh trọng yếu, Tuần & Triệt.
  - `cycles.ts` — Tách biệt rõ ràng Đại vận (10 năm), Tiểu vận / Tiểu hạn (1 năm) và Lưu niên Thái Tuế + Sao Lưu.
  - `rulesRegistry.ts` — Minh bạch nguồn quy tắc và các hạng mục chưa hoàn thiện.
- `src/lib/interpretation/` — Bộ máy luận giải 8 chuyên mục (`generator.ts`) và báo cáo Vận trình theo năm (`annual.ts`).
- `src/lib/ai/` — Lớp Trợ lý AI server-only độc lập (`GeminiServerProvider` + `GroundedChartAssistant` ngoại tuyến khóa chặt dữ liệu lá số thật).
- `src/lib/db/` — Interface `ChartRepository` triển khai với SQLite (`node:sqlite`, lưu tại `data/menhban.sqlite`), sẵn sàng chuyển sang PostgreSQL.

## Hướng dẫn chạy & kiểm thử

Yêu cầu: **Node.js 22 LTS** (hỗ trợ `node:sqlite`).

```bash
# Cài đặt thư viện
npm install

# Chạy bộ kiểm thử tự động (Âm lịch, Bộ máy Tử Vi, Đại/Tiểu/Lưu vận, Luận giải, AI, SQLite)
npm test

# Chạy môi trường phát triển
npm run dev

# Biên dịch bản production
npm run build
npm run start
```

## Cấu hình Trợ lý AI tùy chọn (Server-only)

Mặc định ứng dụng chạy **Grounded Chart Assistant** bám sát dữ liệu lá số thật mà không cần API key. Để bật Gemini API phía server, tạo file `.env.local`:

```env
GEMINI_API_KEY=your_server_side_key
GEMINI_MODEL=gemini-2.5-flash
```

Không đặt `NEXT_PUBLIC_` cho API key để đảm bảo khóa không bao giờ lộ ra phía frontend.
