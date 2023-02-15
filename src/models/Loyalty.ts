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

export const enum ELoyaltyTaskTitle {
  QUEST = "Quest",
  VISIT_SITE = "Visit site",
  REFER_FRIEND = "Refer friend",
  SUGGESTIONS = "Suggestions",
  SOCIAL_INTERACTION = "Social interaction",
  PARTNER = "Partner",
}

export type TLoyaltyTabs = "Tasks" | "Scoreboard";

export const enum ETaskStatus {
  ACTIVE = "active",
  DONE = "done",
  EXPIRED = "expired",
  PRE_DONE = "pre-done",
  ADDITIONAL_PROGRAM = "additionalProgram",
  MULTIPLE_DONE = "multipleDone",
  CONFIRMED = "confirmed",
  REJECTED = "rejected",
  ON_REVIEW = "onReview",
}

export interface ITaskTrackingData {
  taskName: string;
  taskPoints: number;
  questPointsSum: number;
}

export interface ILoyaltyTaskPoints {
  total: number;
  earned: number;
  available: number;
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
  description: string;
  size: number;
  type: ELoyaltyTasks;
  startAt: string | null;
  endAt: string | null;
  status: ETaskStatus;
  points: number;
  body: {
    link?: string;
    redirectLink?: string;
    mentionUserId?: string;
    mentionUserName?: string;
    email?: string;
    description?: string | null;
    suggestionDescription?: string;
    answer?: string;
    completedAt: string | number | undefined | null;
    additionalProgram?: IAdditionalProgram | null;
    suggestions?: ILoyaltyMultipleSuggestion[];
    status?: boolean | string;
    inviteLink?: string;
    attempts?: number;
    taskCompletedTweetId?: number;
    videoId?: string;
    isOnboardingTask?: boolean;
    buttonText?: string;
    linkTitle?: string;
    onboardingTitle?: string;
    onboardingDescription?: string;
  };
  tasks: ILoyaltyTask[];
  multipleStatus: "active" | "done";
}

export interface ILoyaltyProjects {
  participated: ILoyaltyProject[];
  all: ILoyaltyProject[];
  taskTypes: ELoyaltyTaskTitle[];
}

export interface ILoyaltyProject {
  id: number;
  previewImage: string;
  backgroundImage: string;
  projectName: string;
  shortDescription: string;
  projectDescription: string;
  startAt: string;
  endAt: string;
  linkTitle: string;
  loyaltyTasks: ILoyaltyTask[];
  taskTypes: ELoyaltyTasks[];
  media: any[];
  bucket: string;
  tasks: {
    total: number;
    done: number;
  };
  points: ILoyaltyTaskPoints;
}

export interface IUserInfo {
  completedProjectTasksCount: number;
  earnedPoints: number;
  projectTasksCount: number;
  wallet: string;
}

export interface IScore {
  id: number;
  place: number;
  wallet: string;
  earnedPoints: number;
  projectTasksCount: number;
  completedProjectTasksCount: number;
  userInfo: IUserInfo | null;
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
