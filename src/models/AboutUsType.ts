import p4a from "@assets/images/about-us/Img_P4A.png";
import poa from "@assets/images/about-us/Img_PoA.png";

export interface IAboutDataItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  image: string;
}

export interface IAboutPointItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  soon: boolean;
  list: string[];
}

export const aboutPointsData: IAboutPointItem[] = [
  {
    id: 1,
    icon: "menu-community",
    title: "Community & social hub",
    description:
      "Join like-minded investors, entrepreneurs, creators, and crypto enthusiasts all over the world. Our hub is meant to possess the most valuable info about the crypto and NFT industry, as well as closed groups, webinars, meetups, and many more.",
    soon: false,
    list: [],
  },
  {
    id: 2,
    icon: "menu-knowledge",
    title: "AlphaAcademy",
    description:
      "Get private access to our unique knowledge base, with tips and insights from crypto industry leaders and the most acknowledged influencers on WEB 3.0. Hundreds of hours of video content, and thousands of scholarly articles about how crypto works, and how can you conquer the market.",
    soon: false,
    list: [],
  },
  {
    id: 3,
    icon: "menu-loyalty",
    title: "AlphaQuest  Program",
    description:
      "AlphaQuest is a core feature of our community & social hub. This unique mechanic allows AlphaGuilty users to become a real part of our product. Each user can help our ecosystem grow better, stronger, and improve each day, increasing our mutual value and the value of all our projects",
    soon: false,
    list: [],
  },
  {
    id: 4,
    icon: "menu-calendar",
    title: "AlphaReminder",
    description:
      "Never miss upcoming presales, events, meetups, and webinars, which happen all over the space almost every day. Our sophisticated AlphaReminder tool will help to stay up to date with all crypto events around the globe.",
    soon: true,
    list: [],
  },
  {
    id: 5,
    icon: "menu-launchpad",
    title: "Multi packages of pre-sales",
    description:
      "Join our multi-launches of complementary projects. Get access to even more allocation and obtain multi-asset packages with additional benefits.",
    soon: true,
    list: [],
  },
  {
    id: 6,
    icon: "menu-staking",
    title: "Staking",
    description:
      "Earn extra access to our limited sales by stacking your $ALPHAG. The more you stake, the higher allocation you get.",
    soon: true,
    list: [],
  },
  {
    id: 7,
    icon: "menu-marketplace",
    title: "Marketplace",
    description:
      "We are developing a robust and community-driven cross-chain marketplace to boost our primary and secondary markets. Trading virtual assets have never been so easy.",
    soon: true,
    list: [],
  },
  {
    id: 8,
    icon: "menu-dashboard",
    title: "Data-driven analytics",
    description:
      "Our high-scaled analytic algorithms evaluate tons of data, generating customs reports, such as:",
    soon: true,
    list: [
      "Projects vitality rate",
      "Community score",
      "Influence rate",
      "Scam score",
    ],
  },
];

export const aboutData: IAboutDataItem[] = [
  {
    id: 1,
    icon: "web",
    title: "Pay for Allocation (P4A)",
    description:
      "Simply stake enough of $ALPHAG tokens to get into an investment tier. The more tokens the higher the tier, the higher the allocation you get.",
    image: p4a,
  },
  {
    id: 2,
    icon: "web",
    title: "Proof of Allocation (PoA)",
    description:
      "A place in a leaderboard of 1000 participants who are able to participle in project launches. The leaderboard gets fixed before the sale, based on simple descending order of tokens staked. Those who made it there, participates in the sales.",
    image: poa,
  },
];
