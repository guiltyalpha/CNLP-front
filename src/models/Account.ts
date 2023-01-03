export type TSettingsTabs = "Personal info" | "Security" | "Delete";

export interface IAccount {
  connected: boolean
  username?: string
  entryUsername?: string
  authType?: TSocialAuthType
  referralCode: string | null
  wallet: string | null
  image?: string
  connectedAccounts: {
    discord: string | null
    telegram: string | null
    twitter: string | null
  }
}

export interface IPutInvestor {
  username?: string
  wallet?: string
  referralCode?: string
}

export type TSocialAuthType = "twitter" | "discord" | "google" | "telegram";
export interface TSocialDataType {
  code: string
  oauthRequestToken?: string
  oauthRequestTokenSecret?: string
  error?: string
}

export interface IRankScore {
  id: string
  level: string
  income: string
  percent: string
}

export const ranksItems: IRankScore[] = [
  {
    id: "1",
    level: "A",
    income: "1000",
    percent: "5",
  },
  {
    id: "2",
    level: "B",
    income: "3000",
    percent: "7",
  },
  {
    id: "3",
    level: "C",
    income: "5000",
    percent: "9",
  },
  {
    id: "4",
    level: "D",
    income: "10000",
    percent: "11",
  },
  {
    id: "5",
    level: "E",
    income: "25000",
    percent: "13",
  },
  {
    id: "6",
    level: "F",
    income: "50000",
    percent: "15",
  },
  {
    id: "7",
    level: "G",
    income: "75000",
    percent: "17",
  },
  {
    id: "8",
    level: "H",
    income: "125000",
    percent: "19",
  },
  {
    id: "9",
    level: "I",
    income: "150000",
    percent: "21",
  },
  {
    id: "10",
    level: "J",
    income: "300000",
    percent: "23",
  },
  {
    id: "11",
    level: "K",
    income: "500000",
    percent: "25",
  },
];
