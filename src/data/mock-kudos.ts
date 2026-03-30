import type {
  KudoPost,
  HighlightKudo,
  UserInfo,
  UserStats,
  RecentGiftRecipient,
  Hashtag,
  Department,
  SpotlightName,
  Badge,
  SecretBoxOpenResult,
} from "@/types/kudos";

const mockUsers = {
  sender1: {
    id: "u1",
    name: "Nguyễn Văn Anh",
    email: "anh.nguyen@sun-asterisk.com",
    department: "D4 - Web",
    avatarUrl: "/assets/kudos/avatar-placeholder.png",
    starRating: 3,
  },
  sender2: {
    id: "u2",
    name: "Trần Thị Bình",
    email: "binh.tran@sun-asterisk.com",
    department: "D1 - Mobile",
    avatarUrl: "/assets/kudos/avatar-placeholder.png",
    starRating: 4,
  },
  receiver1: {
    id: "u3",
    name: "Lê Minh Cường",
    email: "cuong.le@sun-asterisk.com",
    department: "D2 - AI/ML",
    avatarUrl: "/assets/kudos/avatar-placeholder.png",
    starRating: 5,
  },
  receiver2: {
    id: "u4",
    name: "Phạm Hồng Dung",
    email: "dung.pham@sun-asterisk.com",
    department: "D3 - QA",
    avatarUrl: "/assets/kudos/avatar-placeholder.png",
    starRating: 3,
  },
  receiver3: {
    id: "u5",
    name: "Hoàng Thanh Tùng",
    email: "tung.hoang@sun-asterisk.com",
    department: "D4 - Web",
    avatarUrl: "/assets/kudos/avatar-placeholder.png",
    starRating: 4,
  },
};

export const mockKudosPosts: KudoPost[] = [
  {
    id: "k1",
    sender: mockUsers.sender1,
    receiver: mockUsers.receiver1,
    content:
      "Cảm ơn anh đã hỗ trợ team hoàn thành dự án đúng deadline. Anh luôn sẵn sàng giúp đỡ mọi người và tinh thần làm việc rất tuyệt vời!",
    category: "IDOL GIỚI TRẺ",
    hashtags: ["#Dedicated", "#Inspiring", "#TeamPlayer", "#Passionate", "#Leader"],
    media: [
      { id: "m1", type: "image", url: "/assets/kudos/placeholder-1.jpg" },
      { id: "m2", type: "image", url: "/assets/kudos/placeholder-2.jpg" },
      { id: "m3", type: "image", url: "/assets/kudos/placeholder-3.jpg" },
    ],
    heartCount: 1250,
    isHearted: false,
    createdAt: "2025-10-30T18:00:00Z",
  },
  {
    id: "k2",
    sender: mockUsers.sender2,
    receiver: mockUsers.receiver2,
    content:
      "Bạn đã làm rất tốt trong việc review code và đảm bảo chất lượng sản phẩm. Nhờ có bạn mà team luôn tự tin khi release.",
    category: "TOP TALENT",
    hashtags: ["#Quality", "#Reliable", "#DetailOriented"],
    media: [
      { id: "m4", type: "video", url: "/assets/kudos/video-placeholder.mp4", thumbnailUrl: "/assets/kudos/placeholder-1.jpg" },
    ],
    heartCount: 890,
    isHearted: true,
    createdAt: "2025-10-29T14:30:00Z",
  },
  {
    id: "k3",
    sender: mockUsers.receiver1,
    receiver: mockUsers.sender1,
    content:
      "Anh là người mentor tuyệt vời nhất mà em từng gặp. Cảm ơn anh đã luôn kiên nhẫn hướng dẫn và chia sẻ kiến thức.",
    category: "BEST MANAGER",
    hashtags: ["#Mentor", "#KnowledgeSharing", "#Patient", "#Growth"],
    media: [],
    heartCount: 2100,
    isHearted: false,
    createdAt: "2025-10-28T09:15:00Z",
  },
  {
    id: "k4",
    sender: mockUsers.receiver2,
    receiver: mockUsers.receiver3,
    content:
      "Cảm ơn bạn đã thiết kế UI/UX xuất sắc cho dự án mới. Khách hàng rất hài lòng với kết quả!",
    category: "SIGNATURE 2025",
    hashtags: ["#Creative", "#Design", "#UserFirst"],
    media: [
      { id: "m5", type: "image", url: "/assets/kudos/placeholder-2.jpg" },
      { id: "m6", type: "image", url: "/assets/kudos/placeholder-3.jpg" },
    ],
    heartCount: 560,
    isHearted: false,
    createdAt: "2025-10-27T16:45:00Z",
  },
  {
    id: "k5",
    sender: mockUsers.sender1,
    receiver: mockUsers.sender2,
    content:
      "Chị luôn là nguồn cảm hứng cho cả team với tinh thần nhiệt huyết và sáng tạo không ngừng. Cảm ơn chị rất nhiều!",
    category: "MVP",
    hashtags: ["#Inspiration", "#Creative", "#Energetic", "#Positive", "#TeamSpirit", "#Amazing"],
    media: [
      { id: "m7", type: "image", url: "/assets/kudos/placeholder-1.jpg" },
    ],
    heartCount: 1800,
    isHearted: true,
    createdAt: "2025-10-26T11:00:00Z",
  },
];

export const mockHighlightKudos: HighlightKudo[] = mockKudosPosts
  .slice(0, 5)
  .map((post, index) => ({
    ...post,
    rank: index + 1,
  }));

export const mockUserStats: UserStats = {
  kudosReceived: 25,
  kudosSent: 18,
  heartsReceived: 142,
  secretBoxesOpened: 3,
  secretBoxesRemaining: 2,
};

export const mockRecentGifts: RecentGiftRecipient[] = [
  { id: "g1", name: "Huỳnh Dương Xuân", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g2", name: "Nguyễn Thị Mai", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 voucher Grab" },
  { id: "g3", name: "Trần Văn Hùng", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g4", name: "Lê Hoàng Nam", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 voucher Coffee" },
  { id: "g5", name: "Phạm Thanh Hà", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g6", name: "Võ Minh Tuấn", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 voucher Grab" },
  { id: "g7", name: "Đỗ Thị Lan", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g8", name: "Bùi Văn Đức", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 voucher Coffee" },
  { id: "g9", name: "Ngô Thị Hương", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g10", name: "Dương Văn Phong", avatarUrl: "/assets/kudos/avatar-placeholder.png", giftDescription: "Nhận được 1 voucher Grab" },
];

export const mockHashtags: Hashtag[] = [
  { id: "h1", name: "#Dedicated" },
  { id: "h2", name: "#Inspiring" },
  { id: "h3", name: "#TeamPlayer" },
  { id: "h4", name: "#Passionate" },
  { id: "h5", name: "#Creative" },
  { id: "h6", name: "#Quality" },
  { id: "h7", name: "#Leader" },
  { id: "h8", name: "#Mentor" },
];

export const mockDepartments: Department[] = [
  { id: "d1", name: "D1 - Mobile" },
  { id: "d2", name: "D2 - AI/ML" },
  { id: "d3", name: "D3 - QA" },
  { id: "d4", name: "D4 - Web" },
  { id: "d5", name: "D5 - Embedded" },
];

export const mockSpotlightNames: SpotlightName[] = [
  { id: "s1", name: "Nguyễn Văn Anh", kudosCount: 45, department: "D4 - Web", size: "xl" },
  { id: "s2", name: "Trần Thị Bình", kudosCount: 38, department: "D1 - Mobile", size: "lg" },
  { id: "s3", name: "Lê Minh Cường", kudosCount: 32, department: "D2 - AI/ML", size: "lg" },
  { id: "s4", name: "Phạm Hồng Dung", kudosCount: 28, department: "D3 - QA", size: "md" },
  { id: "s5", name: "Hoàng Thanh Tùng", kudosCount: 25, department: "D4 - Web", size: "md" },
  { id: "s6", name: "Vũ Thị Hạnh", kudosCount: 22, department: "D1 - Mobile", size: "md" },
  { id: "s7", name: "Đặng Văn Khoa", kudosCount: 18, department: "D5 - Embedded", size: "sm" },
  { id: "s8", name: "Bùi Thanh Lan", kudosCount: 15, department: "D2 - AI/ML", size: "sm" },
  { id: "s9", name: "Ngô Minh Phúc", kudosCount: 12, department: "D3 - QA", size: "sm" },
  { id: "s10", name: "Lý Thị Quỳnh", kudosCount: 10, department: "D4 - Web", size: "sm" },
  { id: "s11", name: "Trương Văn Sơn", kudosCount: 9, department: "D1 - Mobile", size: "sm" },
  { id: "s12", name: "Đinh Thị Uyên", kudosCount: 8, department: "D5 - Embedded", size: "sm" },
  { id: "s13", name: "Mai Văn Vinh", kudosCount: 7, department: "D2 - AI/ML", size: "sm" },
  { id: "s14", name: "Cao Thị Xuân", kudosCount: 6, department: "D3 - QA", size: "sm" },
  { id: "s15", name: "Hồ Văn Yên", kudosCount: 5, department: "D4 - Web", size: "sm" },
];

export const mockSearchUsers: UserInfo[] = [
  mockUsers.sender1,
  mockUsers.sender2,
  mockUsers.receiver1,
  mockUsers.receiver2,
  mockUsers.receiver3,
];

export const mockAvailableHashtags: string[] = [
  "#Dedicated",
  "#Inspiring",
  "#TeamPlayer",
  "#Passionate",
  "#Creative",
  "#Quality",
  "#Leader",
  "#Mentor",
  "#KnowledgeSharing",
  "#Reliable",
];

export const mockTotalKudos = 388;

const badgePool: { badge: Badge; weight: number }[] = [
  { badge: { type: "stay_gold", name: "Stay Gold", imageUrl: "/assets/badges/stay-gold.png" }, weight: 30 },
  { badge: { type: "flow_to_horizon", name: "Flow to Horizon", imageUrl: "/assets/badges/flow-to-horizon.png" }, weight: 25 },
  { badge: { type: "touch_of_light", name: "Touch of Light", imageUrl: "/assets/badges/touch-of-light.png" }, weight: 20 },
  { badge: { type: "beyond_the_boundary", name: "Beyond the Boundary", imageUrl: "/assets/badges/beyond-the-boundary.png" }, weight: 10 },
  { badge: { type: "revival", name: "Revival", imageUrl: "/assets/badges/revival.png" }, weight: 10 },
  { badge: { type: "root_further", name: "Root Further", imageUrl: "/assets/badges/root-further.png" }, weight: 5 },
];

function pickRandomBadge(): Badge {
  const totalWeight = badgePool.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;
  for (const item of badgePool) {
    random -= item.weight;
    if (random <= 0) return item.badge;
  }
  return badgePool[0].badge;
}

export async function mockOpenSecretBox(boxId: string, currentRemaining: number): Promise<SecretBoxOpenResult> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    id: boxId,
    badge: pickRandomBadge(),
    remainingCount: Math.max(0, currentRemaining - 1),
  };
}
