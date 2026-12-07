/** 撰写指导：新增字段同步 docs/content 和模板；业务冲突先走产品决策。
 * 类型仅是结构契约；状态、坐标、许可与奖励还需运行时校验。
 */
export type District = 'Little India' | 'Chinatown' | 'Kampong Glam' | 'Sentosa' | 'Civic District';
export type Unknown = 'UNKNOWN';
export type Status = 'Draft' | 'Pending Verification' | 'Verified' | 'Active' | 'Temporarily Unavailable' | 'Retired';
export interface ActivityBase {
  id: string;
  version: number;
  title: string;
  description: string;
  district: District;
  area: 'Core' | 'Extended';
  theme: string;
  tags: string[];
  status: Status;
  location: { name: string; address: string | Unknown; postalCode: string | Unknown;
    coordinates: { latitude: number; longitude: number } | Unknown };
  hours: string | Unknown;
  durationMin: number | Unknown;
  cost: { category: 'Free' | 'Paid' | 'Optional' | 'Unknown'; status: 'UNKNOWN' | 'PENDING_VERIFICATION' | 'VERIFIED';
    amount: number | Unknown; currency: 'SGD'; eligibility: string | Unknown };
  image: string | Unknown;
  referenceNotes: string[];
  verification: { status: 'Pending Verification' | 'Verified'; verifiedDate: string | Unknown;
    sourceUrls: string[]; gates: { locationAndAccess: boolean; fieldPlayable: boolean;
      rulesReviewed: boolean; costAndRights: boolean; independentPlaytest: boolean } };
}
export type Quest =
  | { kind: 'multiple_choice'; question: string; options: { id: string; text: string }[]; correctOptionId: string; hints: string[] }
  | { kind: 'visual_matching'; question: string; clueImage: string; options: { id: string; image: string; alt: string }[]; correctOptionId: string; hints: string[] }
  | { kind: 'short_answer'; question: string; acceptedAnswers: string[]; hints: string[] };
// 15/30 来自最新修订工作基线；重复奖励未决，不写死在卡片组件。
export type Activity = ActivityBase & (
  { type: 'experience'; mode: 'Discover'; xp: 15; completion: 'self_confirm'; quest?: never } |
  { type: 'quest'; mode: 'Explore'; xp: 30; completion: 'rule_answer'; quest: Quest }
);
