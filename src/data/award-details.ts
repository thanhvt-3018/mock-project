import type { AwardDetail } from "@/types/awards";

export const awardDetails: AwardDetail[] = [
  {
    id: "top-talent",
    slug: "top-talent",
    title: "Top Talent",
    description:
      "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc nhất, có đóng góp nổi bật trong năm 2025 — những người không ngừng nỗ lực, chủ động định hướng và kiến tạo chuyên môn công nghệ, hiệu suất công việc vượt trội, luôn mang tới giá trị to lớn cho khách hàng và đồng đội. Với tinh thần tiên phong mạnh mẽ, sẵn sàng đón nhận thách thức, luôn thúc đẩy sáng tạo và lan toả giá trị, họ là biểu tượng của sự xuất sắc — mang đậm tinh thần đổi mới, sáng tạo, dẫn dắt và truyền cảm hứng cho cả tổ chức.",
    imageUrl: "/assets/homepage/award-top-talent.png",
    awardCount: "10",
    awardUnit: "Đơn vị",
    prizeValues: [
      { label: "cho mỗi giải thưởng", amount: "7.000.000 VNĐ" },
    ],
  },
  {
    id: "top-project",
    slug: "top-project",
    title: "Top Project",
    description:
      "Giải thưởng Top Project vinh danh các tập thể dự án xuất sắc với kết quả kinh doanh vượt kỳ vọng. Hiệu quả vận hành tối ưu và sự khẩn trương làm việc tốt hơn, nhanh hơn mỗi ngày là cấu phần không thể thiếu của những dự án xuất sắc. Đây là các dự án có số liệu phân tích kỹ thuật cao, hiệu suất lao động tốt và nhận được phản hồi tích cực từ khách hàng. Gold Partner — luôn chủ động sáng tạo, luôn nỗ lực chuẩn phát triển mới kể từ trong quá trình phát triển dự án, tạo nên mô hình tiêu biểu để xuất bản thành ấn phẩm và tài liệu chuyên nghiệp.",
    imageUrl: "/assets/homepage/award-top-project.png",
    awardCount: "02",
    awardUnit: "Tập thể",
    prizeValues: [
      { label: "cho mỗi giải thưởng", amount: "15.000.000 VNĐ" },
    ],
  },
  {
    id: "top-project-leader",
    slug: "top-project-leader",
    title: "Top Project Leader",
    description:
      "Giải thưởng Top Project Leader vinh danh những nhà quản lý dự án xuất sắc — những người hội tụ sự năng tụi, trí, và tư duy 'Aim High — Be Agile' trong mọi hoạt động. Họ là những nhà lãnh đạo biết cách truyền cảm hứng và dẫn dắt đội ngũ vượt qua thử thách để đạt được mục tiêu cao nhất, mà còn giữ vững nguyên tắc minh bạch, tính thân Monozukuri, và trường thành để tối ưu hoá năng lực và thúc đẩy bản lĩnh lực — hạnh phúc bền vững cho cả đội dự án.",
    imageUrl: "/assets/homepage/award-top-project-leader.png",
    awardCount: "03",
    awardUnit: "Cá nhân",
    prizeValues: [
      { label: "cho mỗi giải thưởng", amount: "7.000.000 VNĐ" },
    ],
  },
  {
    id: "best-manager",
    slug: "best-manager",
    title: "Best Manager",
    description:
      "Giải thưởng Best Manager vinh danh những nhà lãnh đạo tài ba — người đã dẫn dắt đội ngũ của mình tạo ra kết quả vượt kỳ vọng, tác động vốt kết sử dụng hiệu quả kinh doanh và sự phát triển bền vững của cá nhân mỗi thành viên. Dưới sự lãnh đạo của họ, đội ngũ luôn chinh phục các mục tiêu mới mỗi tháng. Bằng năng lực lãnh đạo xuất sắc và tầm nhìn chiến lược, họ không chỉ nâng cao năng lực vận hành mà còn truyền cảm hứng, giúp mỗi thành viên phát triển tối đa tiềm năng.",
    imageUrl: "/assets/homepage/award-best-manager.png",
    awardCount: "01",
    awardUnit: "Cá nhân",
    prizeValues: [{ label: "", amount: "10.000.000 VNĐ" }],
  },
  {
    id: "signature-2025-creator",
    slug: "signature-2025-creator",
    title: "Signature 2025 - Creator",
    description:
      "Giải thưởng Signature vinh danh và khắc hoạ tên tuổi của một bước tiến đặc trưng, riêng biệt của Sun* trong thời đại từng thời kỳ. Trong năm 2025, giải thưởng Signature vinh danh Creator — cá nhân/tập thể mang sứ mệnh xây dựng cho cộng đồng, văn hoá, hoặc phát triển sản phẩm, chương trình, hoạt động mới cho Sun*, tiên phong trong hành động. Họ là những người khắc phục nỗi đau từ đó mở ra giải pháp tiến tiến, mang lại giá trị rõ rệt cho đại đa, khách hàng hoặc nội bộ Sun*. Với tốc độ kiến tạo và tinh thần 'Creator' điển hình của Sun*, họ không chỉ ứng phó với nhu cầu, mà khai phá mới và tạo nên những thay đổi mang tính đột phá, nhiều cảm hứng cho cả tổ chức.",
    imageUrl: "/assets/homepage/award-signature-creator.png",
    awardCount: "01",
    awardUnit: "Cá nhân\nTập thể",
    prizeValues: [
      { label: "cho giải cá nhân", amount: "5.000.000 VNĐ" },
      { label: "cho giải tập thể", amount: "8.000.000 VNĐ" },
    ],
  },
  {
    id: "mvp",
    slug: "mvp",
    title: "MVP (Most Valuable Person)",
    description:
      "Giải thưởng MVP vinh danh cá nhân xuất sắc nhất năm — gương mặt tiêu biểu đại diện cho toàn bộ giá trị cốt lõi của Sun*. Họ là người đã thể hiện năng lực vượt bậc, tinh thần cống hiến tuyệt vời, có ảnh hưởng sâu rộng đến tổ chức. Không chỉ nổi bật kết hiệu suất và kết quả công việc, họ còn là nguồn cảm hứng lớn bằng những hành động đổi mới, sáng tạo, dẫn dắt và đảm nhận tinh thần kiên trì, thúc đẩy sự phát triển bền vững cho cả đội ngũ. MVP là người đại đặt ra dấu ấn không thể thay thế — hình mẫu điển hình cho tinh thần và giá trị mà Sun* hướng tới.",
    imageUrl: "/assets/homepage/award-mvp.png",
    awardCount: "01",
    awardUnit: "Cá nhân",
    prizeValues: [{ label: "", amount: "15.000.000 VNĐ" }],
  },
];
