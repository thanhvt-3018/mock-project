import type { AwardCategory } from "@/types/homepage";

export const awardCategories: AwardCategory[] = [
  {
    id: "top-talent",
    slug: "top-talent",
    title: "Top Talent",
    description:
      "Giải thưởng vinh danh những cá nhân xuất sắc nhất, có đóng góp nổi bật trong năm.",
    imageUrl: "/assets/homepage/award-top-talent.png",
  },
  {
    id: "top-project",
    slug: "top-project",
    title: "Top Project",
    description:
      "Giải thưởng dành cho những dự án tiêu biểu, mang lại giá trị vượt trội cho khách hàng và công ty.",
    imageUrl: "/assets/homepage/award-top-project.png",
  },
  {
    id: "top-project-leader",
    slug: "top-project-leader",
    title: "Top Project Leader",
    description:
      "Giải thưởng vinh danh những người dẫn dắt dự án xuất sắc, tạo nên thành công cho đội nhóm.",
    imageUrl: "/assets/homepage/award-top-project-leader.png",
  },
  {
    id: "best-manager",
    slug: "best-manager",
    title: "Best Manager",
    description:
      "Giải thưởng dành cho những nhà quản lý truyền cảm hứng, phát triển đội ngũ hiệu quả.",
    imageUrl: "/assets/homepage/award-best-manager.png",
  },
  {
    id: "signature-creator",
    slug: "signature-creator",
    title: "Signature 2025 - Creator",
    description:
      "Giải thưởng tôn vinh những cá nhân sáng tạo, đem đến những ý tưởng đột phá trong năm 2025.",
    imageUrl: "/assets/homepage/award-signature-creator.png",
  },
  {
    id: "mvp",
    slug: "mvp",
    title: "MVP",
    description:
      "Giải thưởng dành cho cá nhân có giá trị nhất, đóng góp then chốt vào thành công chung.",
    imageUrl: "/assets/homepage/award-mvp.png",
  },
];
