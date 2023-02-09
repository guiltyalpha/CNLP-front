export type TLoyaltyTaskType =
  | "fulfilled"
  | "visitLink"
  | "referralLink"
  | "suggestion"
  | "followTwitter"
  | "mentionTwitter"
  | "tweetTwitter"
  | "reTweetTwitter"
  | "joinDiscord"
  | "roleDiscord"
  | "email"
  | "reTweetQuoteTwitter"
  | "partner"
  | "multipleSuggestion"
  | "medium"
  | "joinTelegram"
  | "checkSpaceTwitter"
  | "sequence";
export type TLoyaltyTaskTitle =
  | "Quest"
  | "Visit site"
  | "Refer friend"
  | "Suggestions"
  | "Social interaction"
  | "Partner";
export type TLoyaltyTabs = "Tasks" | "Scoreboard";
export type TStatus =
  | "active"
  | "done"
  | "expired"
  | "pre-done"
  | "additionalProgram"
  | "multipleDone";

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
  type: TLoyaltyTaskType;
  startAt: string | null;
  endAt: string | null;
  status: TStatus;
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
  };
  tasks: ILoyaltyTask[];
  multipleStatus: "active" | "done";
}

export enum ELoyaltyTaskTitle {
  "fulfilled" = "Quest",
  "visitLink" = "Visit site",
  "referralLink" = "Refer friend",
  "suggestion" = "Suggestions",
  "multipleSuggestion" = "Suggestions",
  "email" = "Suggestions",
  "medium" = "Social interaction",
  "followTwitter" = "Social interaction",
  "mentionTwitter" = "Social interaction",
  "tweetTwitter" = "Social interaction",
  "reTweetTwitter" = "Social interaction",
  "joinDiscord" = "Social interaction",
  "roleDiscord" = "Social interaction",
  "joinTelegram" = "Social interaction",
  "checkSpaceTwitter" = "Social interaction",
  "reTweetQuoteTwitter" = "Social interaction",
  "partner" = "Partner",
}

export interface ILoyaltyProjects {
  participated: ILoyaltyProject[];
  all: ILoyaltyProject[];
  taskTypes: TLoyaltyTaskTitle[];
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
  taskTypes: TLoyaltyTaskType[];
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
