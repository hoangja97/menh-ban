export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: string;
  readTimeMinutes: number;
  summary: string;
  visualBadge: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  example: {
    title: string;
    content: string;
  };
  quickTable?: {
    headers: string[];
    rows: string[][];
  };
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "tu-vi-dau-so-la-gi",
    title: "Tử Vi Đẩu Số là gì?",
    category: "Nhập môn",
    readTimeMinutes: 5,
    visualBadge: "Nền tảng",
    summary:
      "Hiểu đúng bản chất văn hóa, cấu trúc lịch pháp và cách tiếp cận khoa học – tỉnh táo đối với môn Tử Vi Đẩu Số phương Đông.",
    sections: [
      {
        heading: "1. Nguồn gốc và cấu trúc biểu tượng",
        body: [
          "Tử Vi Đẩu Số là một hệ thống lý số cổ truyền của văn hóa Đông Á, sử dụng thời điểm sinh (năm, tháng, ngày, giờ theo Âm lịch và giới tính) để lập nên một đồ hình gọi là Lá số (Mệnh Bàn) gồm 12 cung.",
          "Tên gọi 'Tử Vi' lấy theo tên ngôi sao trung tâm (Bắc Đẩu Đế tinh), còn 'Đẩu Số' chỉ phương pháp định vị các tinh tú biểu tượng trên 12 phương vị Địa Chi để quan sát mối tương quan giữa tính cách, hoàn cảnh và nhịp điệu thời gian.",
        ],
      },
      {
        heading: "2. Tiếp cận hiện đại: Chiêm nghiệm thay vì mê tín",
        body: [
          "Tại MỆNH BÀN, Tử Vi không được xem là lời phán quyết bất biến về số phận. Một lá số giống như 'bản đồ địa hình' phản ánh xu hướng khí chất, điểm mạnh tự nhiên và những vùng thời tiết cần chuẩn bị ô dù.",
          "Hai người sinh cùng giờ vẫn có cuộc đời khác nhau do gia đình, giáo dục, nỗ lực cá nhân và lựa chọn tại mỗi ngã rẽ. Hiểu lá số giúp ta tự soi chiếu tỉnh táo hơn chứ không thay thế hành động thực tế.",
        ],
      },
    ],
    example: {
      title: "Ví dụ minh họa cách đọc tích cực",
      content:
        "Thay vì lo lắng khi thấy sao Hóa Kỵ ở cung Quan Lộc, góc nhìn hiện đại hiểu đó là dấu hiệu bạn thường dồn nhiều tâm tư vào công việc và dễ nhạy cảm với chi tiết — lời khuyên thực tế là minh bạch văn bản, giao tiếp rõ kỳ vọng và rèn kỹ năng quản trị áp lực.",
    },
  },
  {
    slug: "ngu-hanh",
    title: "Ngũ hành trong Tử Vi Đẩu Số",
    category: "Học thuyết cốt lõi",
    readTimeMinutes: 6,
    visualBadge: "Kim • Mộc • Thủy • Hỏa • Thổ",
    summary:
      "Năm trạng thái vận động Kim, Mộc, Thủy, Hỏa, Thổ cùng quy luật Tương Sinh – Tương Khắc và ý nghĩa của quan hệ Mệnh – Cục.",
    sections: [
      {
        heading: "1. Năm hành tượng trưng cho năm dạng năng lượng",
        body: [
          "Ngũ hành không chỉ là 5 vật chất cụ thể mà là 5 tính chất vận động: Mộc (sinh trưởng, linh hoạt), Hỏa (tỏa sáng, nhiệt huyết), Thổ (ổn định, bao dung), Kim (kỷ luật, sắc bén), Thủy (uyển chuyển, trí tuệ sâu).",
          "Trong lá số Tử Vi, mỗi bản mệnh (Nạp Âm năm sinh), mỗi Ngũ Hành Cục, mỗi cung Địa Chi và từng ngôi sao đều mang một hành nhất định.",
        ],
      },
      {
        heading: "2. Quy luật Tương Sinh – Tương Khắc và Mệnh – Cục",
        body: [
          "Vòng Tương Sinh: Kim sinh Thủy → Thủy sinh Mộc → Mộc sinh Hỏa → Hỏa sinh Thổ → Thổ sinh Kim. Vòng Tương Khắc: Kim khắc Mộc → Mộc khắc Thổ → Thổ khắc Thủy → Thủy khắc Hỏa → Hỏa khắc Kim.",
          "Khi xem lá số, người ta so sánh hành Bản Mệnh (nội lực cá nhân) với hành của Cục (bối cảnh/hoàn cảnh). Cục sinh Mệnh thường gợi ý hoàn cảnh nâng đỡ; Mệnh khắc Cục gợi ý cá nhân có xu hướng tự chủ vượt khó.",
        ],
      },
    ],
    example: {
      title: "Ví dụ quan hệ Mệnh – Cục",
      content:
        "Người sinh năm Giáp Tý (Hải Trung Kim — hành Kim) có cung Mệnh an tại Bính Dần (Lư Trung Hỏa → Hỏa Lục Cục). Hỏa khắc Kim gọi là 'Cục khắc Mệnh', cho thấy môi trường thường đặt ra tiêu chuẩn cao hoặc thử thách buộc đương số rèn luyện bản lĩnh thích nghi.",
    },
    quickTable: {
      headers: ["Hành", "Tính chất biểu tượng", "Sinh ra", "Khắc chế"],
      rows: [
        ["Kim", "Kỷ luật, quyết đoán, sắc bén", "Thủy", "Mộc"],
        ["Mộc", "Sinh trưởng, nhân ái, linh hoạt", "Hỏa", "Thổ"],
        ["Thủy", "Trí tuệ, uyển chuyển, chiều sâu", "Mộc", "Hỏa"],
        ["Hỏa", "Nhiệt huyết, quang minh, tốc độ", "Thổ", "Kim"],
        ["Thổ", "Ổn định, tích lũy, đáng tin cậy", "Kim", "Thủy"],
      ],
    },
  },
  {
    slug: "thien-can-va-dia-chi",
    title: "Thiên Can và Địa Chi",
    category: "Học thuyết cốt lõi",
    readTimeMinutes: 6,
    visualBadge: "60 Hoa Giáp",
    summary:
      "Hệ thống 10 Thiên Can, 12 Địa Chi, chu kỳ Lục Thập Hoa Giáp 60 năm và vai trò của chúng trong việc an sao Tử Vi.",
    sections: [
      {
        heading: "1. 10 Thiên Can và 12 Địa Chi",
        body: [
          "10 Thiên Can gồm: Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý — chia làm 5 Can Dương (vị trí lẻ: Giáp, Bính, Mậu, Canh, Nhâm) và 5 Can Âm (Ất, Đinh, Kỷ, Tân, Quý).",
          "12 Địa Chi gồm: Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi — vừa dùng để đếm năm, tháng, 12 khung giờ trong ngày (mỗi chi 2 tiếng), vừa là tọa độ cố định của 12 cung trên lá số.",
        ],
      },
      {
        heading: "2. Vai trò trong bộ máy tính toán",
        body: [
          "Thiên Can năm sinh quyết định Ngũ Hổ Độn (Can của 12 cung), vị trí Lộc Tồn, Thiên Khôi/Việt, Triệt Không và đặc biệt là bộ Tứ Hóa (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ).",
          "Địa Chi năm sinh quyết định Vòng Thái Tuế, Thiên Mã, Đào Hoa, Hồng Loan, Cô Thần/Quả Tú và điểm khởi Tiểu vận.",
        ],
      },
    ],
    example: {
      title: "Ví dụ ghép Lục Thập Hoa Giáp",
      content:
        "Bội chung nhỏ nhất của 10 Thiên Can và 12 Địa Chi là 60. Can Dương chỉ ghép với Chi Dương (như Giáp Tý, Bính Dần), Can Âm chỉ ghép với Chi Âm (như Ất Sửu, Đinh Mão), tạo thành chu kỳ 60 năm Lục Thập Hoa Giáp.",
    },
  },
  {
    slug: "am-duong",
    title: "Âm Dương trong lập lá số",
    category: "Học thuyết cốt lõi",
    readTimeMinutes: 4,
    visualBadge: "Thuận • Nghịch",
    summary:
      "Cách phân định Dương Nam, Âm Nam, Dương Nữ, Âm Nữ và lý do Âm Dương quyết định chiều xoay của Đại vận.",
    sections: [
      {
        heading: "1. Quy ước Âm Dương theo Thiên Can năm sinh",
        body: [
          "Người sinh năm có Thiên Can Dương (Giáp, Bính, Mậu, Canh, Nhâm) gọi là Dương Nam hoặc Dương Nữ. Người sinh năm có Thiên Can Âm (Ất, Đinh, Kỷ, Tân, Quý) gọi là Âm Nam hoặc Âm Nữ.",
          "Âm và Dương trong triết học phương Đông không có nghĩa tốt – xấu, mà là hai mặt bổ trợ: Dương thiên về chủ động, hướng ngoại, phát tán; Âm thiên về tĩnh tại, hướng nội, tích tụ.",
        ],
      },
      {
        heading: "2. Ảnh hưởng đến Đại vận và Thuận/Nghịch lý",
        body: [
          "Theo quy tắc Nam Phái chuẩn: Dương Nam và Âm Nữ có Đại vận (cùng Vòng Bác Sĩ, Vòng Tràng Sinh) đi THUẬN chiều kim đồng hồ; Âm Nam và Dương Nữ đi NGHỊCH chiều kim đồng hồ.",
          "Khi cực tính năm sinh trùng với cực tính Địa Chi cung Mệnh (cùng Dương hoặc cùng Âm), gọi là Âm Dương thuận lý; khác cực tính gọi là Âm Dương nghịch lý.",
        ],
      },
    ],
    example: {
      title: "Ví dụ phân biệt chiều Đại vận",
      content:
        "Nam sinh năm 1990 (Canh Ngọ — Canh là Dương) là Dương Nam nên Đại vận đi Thuận (ví dụ Dần → Mão → Thìn). Nữ sinh cùng năm 1990 là Dương Nữ nên Đại vận đi Nghịch (Dần → Sửu → Tý).",
    },
  },
  {
    slug: "12-cung-tu-vi",
    title: "Ý nghĩa 12 Cung trên lá số",
    category: "Cấu trúc lá số",
    readTimeMinutes: 7,
    visualBadge: "12 Phương vị",
    summary:
      "Toàn cảnh 12 cung chức (Mệnh, Phụ Mẫu, Phúc Đức... đến Huynh Đệ) và mối liên hệ Tam Phương Tứ Chính.",
    sections: [
      {
        heading: "1. Mười hai lát cắt của đời sống",
        body: [
          "Trên lá số Tử Vi, 12 cung Địa Chi cố định ở khung ngoài được gán lần lượt 12 Cung chức khởi từ Cung Mệnh đi theo chiều thuận: Mệnh → Phụ Mẫu → Phúc Đức → Điền Trạch → Quan Lộc → Nô Bộc → Thiên Di → Tật Ách → Tài Bạch → Tử Tức → Phu Thê → Huynh Đệ.",
          "Ngoài Cung Mệnh (tính cách & nền tảng tiên thiên), còn có Cung Thân luôn đồng cung với một trong 6 cung: Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch hoặc Phu Thê — phản ánh trọng tâm hậu vận.",
        ],
      },
      {
        heading: "2. Nguyên tắc Tam Phương Tứ Chính",
        body: [
          "Không bao giờ đọc một cung tách rời hoàn toàn. Mỗi cung luôn tương tác với cung Đối diện (Xung chiếu, cách 6 cung) và hai cung Tam hợp (cách 4 và 8 cung). Ví dụ, để hiểu toàn diện bản thân cần xem bộ tứ Mệnh – Tài Bạch – Quan Lộc – Thiên Di.",
        ],
      },
    ],
    example: {
      title: "Ví dụ bộ Tam Hợp Mệnh – Tài – Quan",
      content:
        "Nếu Mệnh ở Dần thì Quan Lộc luôn ở Ngọ (+4), Tài Bạch luôn ở Tuất (+8) và Thiên Di ở Thân (+6). Bốn cung này tạo thành khung xương cốt lõi để đọc năng lực, sự nghiệp và môi trường phát triển.",
    },
    quickTable: {
      headers: ["Cung chức", "Phạm vi phản ánh chính"],
      rows: [
        ["Mệnh", "Bản chất cốt lõi, tư duy, khuynh hướng hành xử"],
        ["Phụ Mẫu", "Cha mẹ, bậc tiền bối, ảnh hưởng gia đình gốc"],
        ["Phúc Đức", "Đời sống tinh thần, chiều sâu tâm lý, nếp nhà"],
        ["Điền Trạch", "Tổ ấm, không gian sống, tài sản tích lũy"],
        ["Quan Lộc", "Công danh, nghề nghiệp, phong cách làm việc"],
        ["Nô Bộc", "Bạn bè, đồng nghiệp, cộng sự và mạng lưới xã hội"],
        ["Thiên Di", "Môi trường bên ngoài, xuất hành, giao tiếp xã hội"],
        ["Tật Ách", "Xu hướng thể chất – tinh thần, cách quản trị áp lực"],
        ["Tài Bạch", "Cách kiếm tiền, quản trị tài chính và chi tiêu"],
        ["Tử Tức", "Con cái, thế hệ kế tiếp, thành quả sáng tạo"],
        ["Phu Thê", "Hôn nhân, tình duyên, cách đồng hành thân mật"],
        ["Huynh Đệ", "Anh chị em, người thân ngang hàng, hỗ trợ gần"],
      ],
    },
  },
  {
    slug: "cac-chinh-tinh",
    title: "14 Chính tinh trong Tử Vi Đẩu Số",
    category: "Hệ thống sao",
    readTimeMinutes: 8,
    visualBadge: "Tử Vi & Thiên Phủ",
    summary:
      "Tổng quan hai tinh hệ lớn Vòng Tử Vi (6 sao) và Vòng Thiên Phủ (8 sao) cùng khái niệm độ sáng Miếu, Vượng, Đắc, Bình, Hãm.",
    sections: [
      {
        heading: "1. Hai tinh hệ đối xứng",
        body: [
          "14 Chính tinh là các ngôi sao chủ đạo định hình khung tính chất của từng cung, chia thành hai vòng: Vòng Tử Vi gồm 6 sao đi nghịch (Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh) và Vòng Thiên Phủ gồm 8 sao đi thuận (Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân).",
          "Vì có 14 Chính tinh phân bổ vào 12 cung (một số cung có 2 sao đồng cung), nên luôn tồn tại những cung không có Chính tinh nào — gọi là cung Vô Chính Diệu. Khi đó, ta tham chiếu Chính tinh từ cung đối diện chiếu sang.",
        ],
      },
      {
        heading: "2. Độ sáng Miếu – Vượng – Đắc – Bình – Hãm",
        body: [
          "Cùng một ngôi sao nhưng đóng ở các cung Địa Chi khác nhau sẽ thể hiện mức độ thuận lợi khác nhau. Miếu (M) và Vượng (V) ví như sao ở đúng sở trường, phát huy mặt tích cực rõ nét; Đắc (Đ) ở mức khá tốt; Bình (B) trung hòa; Hãm (H) gợi ý cần nhiều nỗ lực rèn luyện và cát tinh hỗ trợ hơn.",
        ],
      },
    ],
    example: {
      title: "Ví dụ Thái Dương theo khung giờ/phương vị",
      content:
        "Thái Dương tượng trưng cho Mặt Trời nên đạt Miếu/Vượng ở các cung ban ngày (Dần, Mão, Thìn, Tỵ, Ngọ) và ở trạng thái Hãm tại các cung ban đêm (Tuất, Hợi, Tý, Sửu). Điều này hoàn toàn nhất quán với hình tượng thiên văn cổ.",
    },
  },
  {
    slug: "cac-phu-tinh",
    title: "Các Phụ tinh quan trọng: Lục Cát, Lục Sát & Tứ Hóa",
    category: "Hệ thống sao",
    readTimeMinutes: 7,
    visualBadge: "Cát • Sát • Tứ Hóa",
    summary:
      "Vai trò điều chỉnh sắc thái của Lục Cát tinh, Lục Sát tinh, Tứ Hóa, Tuần – Triệt và các vòng sao lớn.",
    sections: [
      {
        heading: "1. Lục Cát tinh & Lục Sát tinh",
        body: [
          "Lục Cát tinh gồm 3 cặp sao hỗ trợ mạnh mẽ: Tả Phù – Hữu Bật (trợ lực đồng hành), Văn Xương – Văn Khúc (học thuật và tài hoa), Thiên Khôi – Thiên Việt (quý nhân và cơ hội).",
          "Lục Sát tinh gồm: Kình Dương – Đà La, Hỏa Tinh – Linh Tinh, Địa Không – Địa Kiếp. Sát tinh không hẳn là 'xấu tuyệt đối'; chúng mang tính xung lực mạnh, thử thách hoặc đột biến — khi gặp Chính tinh phù hợp còn tạo nên sức bật và sự sắc sảo đặc biệt.",
        ],
      },
      {
        heading: "2. Tứ Hóa và Tuần – Triệt",
        body: [
          "Tứ Hóa (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ) được an theo Thiên Can năm sinh (hoặc năm xem đối với Lưu Tứ Hóa), đóng vai trò 'kích hoạt biến chuyển' cho các ngôi sao gốc.",
          "Tuần Không và Triệt Không là hai dấu mốc không vong tác động lên cặp cung liền kề, thường làm giảm bớt sự thái quá (hãm cát tinh một phần nhưng cũng giúp kìm hãm bớt tính gắt của sát tinh).",
        ],
      },
    ],
    example: {
      title: "Ví dụ đọc Tứ Hóa năm Giáp",
      content:
        "Người sinh năm Thiên Can Giáp có bộ Tứ Hóa: Liêm Trinh Hóa Lộc, Phá Quân Hóa Quyền, Vũ Khúc Hóa Khoa và Thái Dương Hóa Kỵ. Nhìn vị trí 4 cung chứa các sao này giúp thấy ngay nơi dễ thuận lợi (Lộc/Khoa), nơi chủ động (Quyền) và nơi cần chú tâm gỡ vướng (Kỵ).",
    },
  },
  {
    slug: "dai-van-va-tieu-van",
    title: "Phân biệt Đại vận, Tiểu vận và Lưu niên",
    category: "Xem vận trình",
    readTimeMinutes: 6,
    visualBadge: "3 Lớp thời gian",
    summary:
      "Tránh nhầm lẫn phổ biến nhất khi xem Tử Vi: phân biệt rạch ròi Đại vận (10 năm), Tiểu vận (Tiểu hạn 1 năm) và Lưu niên Thái Tuế.",
    sections: [
      {
        heading: "1. Ba tầng thời gian hoàn toàn khác nhau",
        body: [
          "Đại vận là chu kỳ lớn kéo dài 10 năm trên mỗi cung, khởi từ cung Mệnh ở số tuổi bằng số Cục (2, 3, 4, 5 hoặc 6 tuổi mụ) và chạy thuận/nghịch theo Âm Dương Nam Nữ. Đại vận quyết định 'khí hậu' cả thập kỷ.",
          "Tiểu vận (Tiểu hạn) là chuyển dịch 1 năm khởi theo Tam hợp Địa Chi năm sinh; quy ước Nam Phái: Nam đi Thuận, Nữ đi Nghịch (không phụ thuộc Can năm).",
          "Lưu niên (Lưu Niên Thái Tuế) luôn an đúng tại cung có Địa Chi trùng với năm muốn xem (ví dụ năm 2026 Bính Ngọ thì cung Lưu Niên luôn ở cung Ngọ), đi kèm các sao Lưu và Lưu Tứ Hóa tính theo Can Chi năm đó.",
        ],
      },
      {
        heading: "2. Cách kết hợp đọc vận trình chuẩn xác",
        body: [
          "Nguyên tắc truyền thống là 'Lá số gốc là thân cây, Đại vận là cành lớn, Lưu niên và Tiểu vận là hoa lá từng mùa'. Không nên chỉ nhìn một sao Lưu hung mà kết luận xấu nếu Đại vận và lá số gốc đang vững vàng.",
        ],
      },
    ],
    example: {
      title: "Ví dụ cụ thể năm 2026 (Bính Ngọ)",
      content:
        "Một nam mệnh sinh năm Canh Ngọ (1990) xem năm 2026 (37 tuổi mụ): Lưu niên Thái Tuế đóng ở cung Ngọ (theo Chi năm 2026), còn Tiểu vận tuổi 37 đóng ở cung Thìn (khởi từ Thìn, Nam đi thuận 36 bước quay về Thìn). Hai cung này hoàn toàn tách biệt và bổ sung góc nhìn cho nhau.",
    },
  },
  {
    slug: "cach-doc-la-so-tu-vi",
    title: "Cách đọc một lá số Tử Vi cho người mới",
    category: "Hướng dẫn thực hành",
    readTimeMinutes: 6,
    visualBadge: "5 Bước đọc",
    summary:
      "Quy trình 5 bước đơn giản, có hệ thống giúp người mới không bị choáng ngợp trước hàng chục tên sao trên lá số.",
    sections: [
      {
        heading: "Bước 1 – Kiểm tra Thiên Bàn (phần giữa lá số)",
        body: [
          "Đầu tiên luôn kiểm tra lại ngày giờ sinh Dương/Âm lịch, giới tính, Nạp Âm Bản Mệnh, Ngũ Hành Cục và vị trí Cung Thân. Nếu giờ sinh không chắc chắn, cần đối chiếu giờ liền kề trước khi đi sâu.",
        ],
      },
      {
        heading: "Bước 2 – Đọc bộ tứ cốt lõi Mệnh – Tài – Quan – Di",
        body: [
          "Xem cung Mệnh có Chính tinh gì, độ sáng ra sao (Miếu/Vượng hay Hãm), sau đó nhìn sang Quan Lộc, Tài Bạch và Thiên Di để thấy bức tranh tổng thể về tính cách, công việc và môi trường.",
        ],
      },
      {
        heading: "Bước 3 – Quan sát Tứ Hóa, Lục Cát, Lục Sát và Tuần/Triệt",
        body: [
          "Tìm 4 vị trí Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ để biết điểm mạnh và điểm cần lưu tâm nhất. Đừng sợ sát tinh hay Tuần/Triệt — hãy xem chúng kết hợp thế nào với Chính tinh.",
        ],
      },
      {
        heading: "Bước 4 & 5 – Xem cung Thân và Vận trình hiện tại",
        body: [
          "Kiểm tra Cung Thân cư cung nào để biết hướng chuyển dịch hậu vận, cuối cùng mới đối chiếu Đại vận 10 năm hiện tại cùng Lưu niên năm đang sống để rút ra kế hoạch hành động thực tế.",
        ],
      },
    ],
    example: {
      title: "Mẹo thực hành ngay trên MỆNH BÀN",
      content:
        "Khi mở trang Lá số cá nhân, bạn hãy bấm trực tiếp vào cung Mệnh — hệ thống sẽ tự động tô sáng 3 cung Tam Phương Tứ Chính (Tài Bạch, Quan Lộc, Thiên Di) để bạn quan sát mối liên kết chỉ trong một ánh nhìn.",
    },
  },
];

export function getKnowledgeArticleBySlug(slug: string): KnowledgeArticle | null {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug) ?? null;
}
