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
