import { ELinks } from "./Links";

export interface IMenuItem {
  id: number;
  path?: string;
  title: string;
  icon?: string;
  sublist?: IMenuItem[];
  type?: "self" | "redirect" | "reopen";
  status: "active" | "new" | "soon";
  closeMenu?: boolean;
}

export enum EPATH_IDS {
  HOME = 1,
  LOYALTY = 2,
  COMMUNITY = 3,
  LAUNCHPAD = 4,
  MARKETPLACE = 5,
  DASHBOARD = 6,
  KNOWLEDGE = 7,
  CALENDAR = 8,
  INFO = 9,
  MORE = 10,
  EVENTS = 11,
  REFERRAL = 12,
}

export const PATHS = {
  "/twitter": EPATH_IDS.COMMUNITY,
  "/telegram": EPATH_IDS.COMMUNITY,
  "/discord": EPATH_IDS.COMMUNITY,
  "/medium": EPATH_IDS.COMMUNITY,
  "/nft-launchpad": EPATH_IDS.LAUNCHPAD,
  "/token-launchpad": EPATH_IDS.LAUNCHPAD,
  "/events/twitterspace2": EPATH_IDS.EVENTS,
  "/events/online-meetup": EPATH_IDS.EVENTS,
  "/analytics": EPATH_IDS.KNOWLEDGE,
  "/rankings": EPATH_IDS.KNOWLEDGE,
  "/products": EPATH_IDS.KNOWLEDGE,
  "/videos": EPATH_IDS.KNOWLEDGE,
  "/terms-and-condition": EPATH_IDS.MORE,
  "/privacy-policy": EPATH_IDS.MORE,
  "/cookies-policy": EPATH_IDS.MORE,
};
