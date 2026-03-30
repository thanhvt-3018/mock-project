export interface PrizeValue {
  label: string;
  amount: string;
}

export interface AwardDetail {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  awardCount: string;
  awardUnit: string;
  prizeValues: PrizeValue[];
}
