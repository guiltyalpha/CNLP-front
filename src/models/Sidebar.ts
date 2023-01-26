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
}

export const MENU: IMenuItem[] = [
  {
    id: EPATH_IDS.HOME,
    path: "/",
    icon: "menu-home",
    title: "Home",
    type: "self",
    status: "active",
    closeMenu: true,
  },
  {
    id: EPATH_IDS.LOYALTY,
    path: "/quest",
    icon: "menu-loyalty",
    title: "AlphaQuest",
    type: "self",
    status: "new",
    closeMenu: true,
  },
  {
    id: EPATH_IDS.COMMUNITY,
    icon: "menu-community",
    title: "Community",
    status: "active",
    sublist: [
      {
        id: 1,
        path: "https://go.alphaguilty.io/twitter",
        title: "Twitter",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
      {
        id: 2,
        path: "https://go.alphaguilty.io/telegram",
        title: "Telegram",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
      {
        id: 3,
        path: "https://go.alphaguilty.io/discord",
        title: "Discord",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
      {
        id: 4,
        path: "https://go.alphaguilty.io/medium",
        title: "Medium",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
      {
        id: 5,
        path: "https://go.alphaguilty.io/tiktok",
        title: "TikTok",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
      {
        id: 6,
        path: "https://go.alphaguilty.io/youtube",
        title: "Youtube",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
    ],
  },
  // {
  //   id: EPATH_IDS.LAUNCHPAD,
  //   path: "/alpha-launcher",
  //   icon: "menu-launchpad",
  //   title: "AlphaLauncher",
  //   status: "active",
  //   type: "self",
  //   closeMenu: true,
  // },
  // {
  //   id: EPATH_IDS.DASHBOARD,
  //   path: "/dashboard",
  //   icon: "menu-dashboard",
  //   type: "self",
  //   status: "active",
  //   title: "Dashboard",
  //   closeMenu: true,
  // },
  {
    id: EPATH_IDS.KNOWLEDGE,
    icon: "menu-knowledge",
    title: "AlphaAcademy",
    status: "active",
    sublist: [
      {
        id: 2,
        path: process.env.REACT_APP_BLOG_HOST || "/",
        title: "Blog",
        type: "reopen",
        status: "active",
        closeMenu: true,
      },
      {
        id: 3,
        path: "https://go.alphaguilty.io/youtube",
        title: "Videos",
        type: "redirect",
        status: "active",
        closeMenu: true,
      },
    ],
  },
  {
    id: EPATH_IDS.EVENTS,
    icon: "menu-events",
    title: "Events",
    status: "active",
    sublist: [
      {
        id: 1,
        path: "/events/twitterspace2",
        title: "Twitter space 2",
        type: "self",
        status: "active",
        closeMenu: true,
      },
      {
        id: 2,
        path: "/events/online-meetup",
        title: "Online meetup",
        type: "self",
        status: "active",
        closeMenu: true,
      },
    ],
  },
  // {
  //   id: EPATH_IDS.INFO,
  //   path: "/about-us",
  //   icon: "menu-info",
  //   title: "About us",
  //   type: "self",
  //   status: "active",
  //   closeMenu: true,
  // },
  // {
  //   id: EPATH_IDS.MARKETPLACE,
  //   path: "/marketplace",
  //   icon: "menu-marketplace",
  //   title: "NFT marketplace",
  //   type: "self",
  //   status: "soon",
  //   closeMenu: true,
  // },
  // {
  //   id: EPATH_IDS.CALENDAR,
  //   path: "/calendar",
  //   icon: "menu-calendar",
  //   title: "AlphaReminder",
  //   type: "self",
  //   status: "soon",
  //   closeMenu: true,
  // },
  {
    id: EPATH_IDS.MORE,
    icon: "menu-more",
    title: "More",
    status: "active",
    sublist: [
      {
        id: 1,
        path: "/terms-and-condition",
        title: "Terms and Conditions",
        type: "self",
        status: "active",
        closeMenu: true,
      },
      {
        id: 2,
        path: "/privacy-policy",
        title: "Privacy Policy",
        type: "self",
        status: "active",
        closeMenu: true,
      },
    ],
  },
];

export const PATHS = {
  "/twitter": EPATH_IDS.COMMUNITY,
  "/telegram": EPATH_IDS.COMMUNITY,
  "/discord": EPATH_IDS.COMMUNITY,
  "/medium": EPATH_IDS.COMMUNITY,
  "/nft-launchpad": EPATH_IDS.LAUNCHPAD,
  "/token-launchpad": EPATH_IDS.LAUNCHPAD,
  "/online-meetup": EPATH_IDS.EVENTS,
  "/analytics": EPATH_IDS.KNOWLEDGE,
  "/rankings": EPATH_IDS.KNOWLEDGE,
  "/products": EPATH_IDS.KNOWLEDGE,
  "/videos": EPATH_IDS.KNOWLEDGE,
  "/terms-and-condition": EPATH_IDS.MORE,
  "/privacy-policy": EPATH_IDS.MORE,
};
