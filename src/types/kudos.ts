export interface UserInfo {
  id: string;
  name: string;
  email: string;
  department: string;
  avatarUrl: string;
  starRating: number;
}

export interface KudoPost {
  id: string;
  sender: UserInfo;
  receiver: UserInfo;
  content: string;
  category: string;
  hashtags: string[];
  media: MediaItem[];
  heartCount: number;
  isHearted: boolean;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  thumbnailUrl?: string;
}

export interface HighlightKudo extends KudoPost {
  rank: number;
}

export interface UserStats {
  kudosReceived: number;
  kudosSent: number;
  heartsReceived: number;
  secretBoxesOpened: number;
  secretBoxesRemaining: number;
}

export interface Hashtag {
  id: string;
  name: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface SecretBoxStatus {
  id: string;
  isOpened: boolean;
  prize: string | null;
}

export interface RecentGiftRecipient {
  id: string;
  name: string;
  avatarUrl: string;
  giftDescription: string;
}

export interface SpotlightName {
  id: string;
  name: string;
  kudosCount: number;
  department: string;
  size: "sm" | "md" | "lg" | "xl";
}

export type BadgeType =
  | "stay_gold"
  | "flow_to_horizon"
  | "touch_of_light"
  | "beyond_the_boundary"
  | "revival"
  | "root_further";

export interface Badge {
  type: BadgeType;
  name: string;
  imageUrl: string;
}

export interface SecretBoxOpenResult {
  id: string;
  badge: Badge;
  remainingCount: number;
}

export interface ImageAttachmentItem {
  file: File;
  previewUrl: string;
}

export interface WriteKudoFormData {
  recipient: UserInfo | null;
  title: string;
  content: string;
  hashtags: string[];
  images: ImageAttachmentItem[];
  isAnonymous: boolean;
}

export interface WriteKudoFormErrors {
  recipient?: string;
  title?: string;
  content?: string;
  hashtags?: string;
  nickname?: string;
}

export interface WriteKudoPayload {
  recipientId: string;
  title: string;
  content: string;
  hashtags: string[];
  imageUrls: string[];
  isAnonymous: boolean;
}
