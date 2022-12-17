export interface IAccount {
  username?: string
  authType?: TSocialAuthType
  referralCode?: string
  wallet?: string
  image?: string

  // actual info
  twitterUsername?: string;
  discordUsername?: string;
  googleUsername?: string;
}

export interface IPutInvestor {
  wallet?: string
  referralCode?: string
}

export type TSocialAuthType = "twitter" | "discord" | "google";
export interface TSocialDataType {
  code: string
  oauthRequestToken?: string
  oauthRequestTokenSecret?: string
}
