import { ChartRuleMeta } from "./types";

export const NAM_PHAI_RULE_META: ChartRuleMeta = {
  schoolId: "nam-phai-thai-thu-lang",
  schoolName: "Tử Vi Đẩu Số Nam Phái (Vân Đằng Thái Thứ Lang)",
  primaryReference:
    "Vân Đằng Thái Thứ Lang — Tử Vi Đẩu Số Tân Biên; đối chiếu bảng an sao Nam Phái phổ dụng tại Việt Nam.",
  calendarReference:
    "Thuật toán Âm lịch thiên văn Việt Nam (Jean Meeus / TS. Hồ Ngọc Đức, tính Sóc & Trung khí theo múi giờ).",
  verifiedModules: [
    "Chuyển đổi Dương lịch ↔ Âm lịch thiên văn (bao gồm năm nhuận 1900–2100)",
    "Xác định Thiên Can, Địa Chi, Lục Thập Hoa Giáp Nạp Âm & Ngũ Hành Bản Mệnh",
    "An Cung Mệnh, Cung Thân, 12 Cung chức, Ngũ Hổ Độn & Ngũ Hành Cục",
    "An 14 Chính tinh (Vòng Tử Vi & Vòng Thiên Phủ) cùng độ sáng Miếu/Vượng/Đắc/Bình/Hãm",
    "An Vòng Thái Tuế (12 sao), Lộc Tồn – Kình Dương – Đà La, Vòng Bác Sĩ (12 sao), Vòng Tràng Sinh (12 sao)",
    "An Lục Cát (Tả/Hữu, Xương/Khúc, Khôi/Việt), Lục Sát (Không/Kiếp, Kình/Đà, Hỏa/Linh), Tứ Hóa theo Can năm (Nam Phái)",
    "An nhóm phụ tinh trọng yếu (Thiên Mã, Đào Hoa, Hồng Loan, Thiên Hỷ, Cô Thần, Quả Tú, Thiên Hình, Thiên Riêu, Thiên Y, Long Trì, Phượng Các, Giải Thần, Tam Thai, Bát Tọa, Ân Quang, Thiên Quý, Thiên Quan, Thiên Phúc)",
    "An Tuần Trung Không Vong & Triệt Lộ Không Vong",
    "Tách biệt Đại vận (10 năm), Tiểu vận / Tiểu hạn (1 năm theo Chi năm sinh & giới tính), Lưu niên Thái Tuế & Sao Lưu theo năm xem",
  ],
  unverifiedOrPlanned: [
    "Một số tạp tinh thứ cấp hiếm (~25–30 sao nhỏ như Thiên Trù, Lưu Hà, Đẩu Quân, Đường Phù, Quốc Ấn, Thiên Tài, Thiên Thọ) chưa được an để tránh đưa công thức chưa kiểm chứng đầy đủ.",
    "Bảng Miếu/Vượng/Đắc/Hãm chi tiết cho toàn bộ phụ tinh thứ cấp (hiện mới áp dụng chuẩn hóa đầy đủ cho 14 Chính tinh và Lục Cát/Lục Sát cốt lõi).",
    "Biến thể trường phái khác (Tử Vi Bắc Phái Tứ Hóa Phi Tinh, hoặc quy ước chia nửa tháng nhuận) chưa bật tùy chọn chuyển đổi trong phiên bản MVP.",
  ],
};
