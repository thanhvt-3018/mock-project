export interface AwardCategory {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface EventConfig {
  eventDatetime: string;
  venue: string;
  livestreamNote: string;
}

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  isExpired: boolean;
}
