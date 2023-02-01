type TAnalytics =
  | "Page Visit"
  | "Wallet Connect click - Init"
  | "Wallet Connect - done"
  | "Wallet Verify click - Init"
  | "Wallet Verify - done"
  | "Push Notification Subs"
  | "Email Subscription";

export interface IAnalyticsData {
  type?: TAnalytics;
  cookieAG?: string;
  cookieGA?: string;
  currentPageName?: string;
  ipAddress?: string;
  lang?: string;
  timezone?: string;
  userAgent?: string;
  country?: string;
  fromAddress?: string;
  previousPage?: string;
  walletConnected?: boolean;
  walletVerifyed?: boolean;
  walletType?: string;
  walletAddress?: string;
  pushNotofocationId?: string;
  email?: string;
}
