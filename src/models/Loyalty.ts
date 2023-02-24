export const enum ELoyaltyTasks {
  FULFILLED = "fulfilled",
  VISIT_LINK = "visitLink",
  REFERRAL_LINK = "referralLink",
  SUGGESTION = "suggestion",
  FOLLOW_TWITTER = "followTwitter",
  MENTION_TWITTER = "mentionTwitter",
  TWEET_TWITTER = "tweetTwitter",
  RE_TWEET_TWITTER = "reTweetTwitter",
  JOIN_DISCORD = "joinDiscord",
  ROLE_DISCORD = "roleDiscord",
  EMAIL = "email",
  RE_TWEET_QUOTE_TWITTER = "reTweetQuoteTwitter",
  PARTNER = "partner",
  MULTIPLE_SUGGESTION = "multipleSuggestion",
  MEDIUM = "medium",
  JOIN_TELEGRAM = "joinTelegram",
  CHECK_SPACE_TWITTER = "checkSpaceTwitter",
  SEQUENCE = "sequence",
  WATCH_VIDEO = "watchVideo",
  SIGN_UP = "signUp",
  COMPLETED_ONBOARDING = "completedOnboarding",
}

export const enum ETaskStatus {
  ACTIVE = "active",
  DONE = "done",
  EXPIRED = "expired",
  ADDITIONAL_PROGRAM = "additionalProgram",
  MULTIPLE_DONE = "multipleDone",
  PRE_DONE = "pre-done",
  CONFIRMED = "confirmed",
  REJECTED = "rejected",
  ON_REVIEW = "onReview",
}

export interface ITaskTrackingData {
  taskName: string;
  taskPoints: number;
  questPointsSum: number;
}

export interface IAdditionalProgram {
  additionalProgramEndAt: string;
  individualDuration: boolean;
  likes: number;
  reTweets: number;
  totalEarned: number;
  tweetId: string;
}

export interface ILoyaltyTask {
  id: number;
  title: string;
  type: ELoyaltyTasks;
  startAt?: string | null;
  endAt?: string | null;
  status: ETaskStatus;
  points: number;
  body: any;
  tasks: ILoyaltyTask[];
  multipleStatus: "active" | "done";
}

export interface IGetLoyaltyProjects {
  searchCount: number;
  isShowMore: boolean;
  loyaltyProjects: ILoyaltyProjects[];
  projectsTitle: string[];
}

export interface ILoyaltyProjects {
  id: number;
  linkTitle: string;
  name: string;
  title: string;
  partnerProjects: PartnerProject[];
  status: LoyaltyProjectStatuses;
  rewards: Rewards;
  startAt: string | null;
  endAt: string | null;
}

export interface ILoyaltyProject {
  linkTitle: string;
  name: string;
  shortDescription: string;
  socialDescription: string;
  partnerProjects: PartnerProject[];
  status: LoyaltyProjectStatuses;
  rewards: Rewards;
  startAt: string | null;
  endAt: string | null;
  claimingStartAt: string | null;
  claimingEndAt: string | null;
  projectDescription: string;
  loyaltyTasks?: ILoyaltyTask[];
  projectInvestorInfo: StickyMenuInvestorInfo;
}

export interface StickyMenuInvestorInfo {
  isClaimed: boolean | undefined;
  scoreboard: LoyaltyProjectsScoreboard[];
  rewardsTable: RewardTable[];
  place: number;
  earnedPoints: number;
  curentPrizePool: Rewards;
  nextPrizePool: NextPrizePool | undefined;
}

export interface NextPrizePool {
  pointsToNextLevel: string;
  rewards: string;
}

export interface LoyaltyProjectsScoreboard {
  id: number;
  place: number;
  wallet: string;
  earnedPoints: number;
}

export interface RewardTable {
  place: string;
  placeRewards: string;
}

export enum LoyaltyProjectStatuses {
  Soon = "soon",
  Expired = "expired",
  Participating = "participating",
  Active = "active",
}

export enum LoyaltyProjectReward {
  Token = "Token",
  NFT = "NFT",
  Whitelist = "Whitelist",
}

export enum LoyaltyProjectTrending {
  Trending = "Trending",
  Newest = "Newest",
}

export interface PartnerProject {
  logo?: string | null;
  verificationIcon: boolean;
  name: string;
}

export interface Rewards {
  whitelisting?: boolean;
  tokens: RewardToken[];
}

export interface RewardToken {
  symbol: string;
  amount: string;
  logo?: string;
}

export interface IUserInfo {
  completedProjectTasksCount: number;
  earnedPoints: number;
  projectTasksCount: number;
  wallet: string;
}

export interface ILoyaltyMultipleSuggestion {
  status: "onReview" | "confirmed" | "rejected";
  email: string;
  description: string;
}

export interface ITelegramData {
  botId: string;
  botName: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  username: string;
  photo_url: string;
  auth_date: number;
  hash: string;
}

export interface ILoyaltyHeroItem {
  id?: number;
  text: string;
  icon: string;
  hideArrow: boolean;
  width?: number;
}

export const loyaltyHeroItems: ILoyaltyHeroItem[] = [
  {
    id: 1,
    text: "With AlphaQuest you can earn crypto by completing tasks of our partners.",
    icon: "loyalty-crown",
    hideArrow: false,
    width: 278,
  },
  {
    id: 2,
    text: "Tasks can range from making a retweet to filling out project feedback forms.",
    icon: "loyalty-report",
    hideArrow: false,
    width: 278,
  },
  {
    id: 3,
    text: "We value real users & our algorithms discourage bots. Therefore, every member of community will be able to get allocation & tokens.",
    icon: "loyalty-every-user",
    hideArrow: true,
    width: 328,
  },
];

export interface IPrize {
  place?: string;
  title: string;
  subTitle?: string;
  image?: string;
}
