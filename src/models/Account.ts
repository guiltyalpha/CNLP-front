export type TSettingsTabs = "Personal info" | "Security" | "Delete";
export type TAccountTabs = "Main Activity" | "Settings";

export interface IPutInvestor {
  username?: string;
  wallet?: string;
  referralCode?: string;
}

export enum EAuthSteps {
  LOGING = "login",
  SIGNUP = "sign-up",
  REFERRALCODE = "referral-code",
  CODE = "code",
  CONFIRM = "confirm",
  REWARD = "reward",
}

export type TSocialAuthType = "twitter" | "discord" | "google" | "telegram";
export interface TSocialDataType {
  code: string;
  oauthRequestToken?: string;
  oauthRequestTokenSecret?: string;
  error?: string;
}

export interface IAccount {
  connected: boolean;
  image?: string;
  isAbilityToBeReferrer?: boolean;
  wallet: string | null;
  username: string;
  investorCreatingTime?: number;
  activeQuests?: number;
  analytics_id?: string;
  connectedAccounts: {
    twitter: string | null;
    discord: string | null;
    telegram: string | null;
  };
  security?: {
    twoFactorAuth: boolean;
    phoneNumber: string | null;
  };
  referralInfo?: {
    code: string;
    alphaGultyIncome: {
      totalTokens: number;
      currentLevel: ILevel | null;
      levels: ILevel[];
      namedLevels: ILevel[];
      referralIncome: number;
      alphaLoyalty: number;
    };
    alphaLoyaltyIncome: {
      alphaLoyalty: number;
      totalProjects: number;
      totalTasks: number;
      loyaltyProjects: IALoyaltyProjects[];
    };
    referralIncomeByMounth: {
      avarageByMounth: number;
      referralIncomeByMounth: IReferralInfoHistory[];
    };
    availableReferralIncome: IAvailableReferralIncome;
    currentReferralRank: {
      currentRank: ReferralRanksRule | null;
      nextRanks: ReferralRanksRule[];
      referralRankReachedVolume: number;
      volumeForNextRank: number;
    };
    monthlyReferralVolume: {
      monthlyReferralVolume: number;
      referralTotal: number;
      ranksTotal: number;
      currentProfit: number;
      monthlyGroupVolume: number;
      referralsByRanks: IReferralByRanksRule[];
    };
  };
}

export interface ILevel {
  number: number;
  place: string;
  avatar: string;
  tokensFrom: number;
  name: string;
}

export interface IALoyaltyProjects {
  amount: number;
  loyaltyProjectsName: string;
}

export interface IReferralInfoHistory {
  amount: number;
  createdAt: Date;
}

export interface ReferralRanksRule {
  profit: number;
  tokensFrom: number;
  name: string;
}

export interface IReferralByRanksRule {
  name: string;
  total: number;
  gropVolume: number;
}

export interface IAvailableReferralIncome {
  availableToClaim: number;
  referralIncomesLastMounth: number;
}

export interface I2FaData {
  phoneNumber?: string;
  code?: string;
  twoFactorAuthToken?: string;
}
