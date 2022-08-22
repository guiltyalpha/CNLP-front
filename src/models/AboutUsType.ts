import image from "@assets/images/AlfaGuilty.png";

export interface IAboutDataItem {
  id: number
  icon: string
  title: string
  description: string
  image: string
}

export interface IAboutPointItem {
  id: number
  icon: string
  title: string
  description: string
  soon: boolean
  list: string[]
}

export const aboutPointsData: IAboutPointItem[] = [
  {
    id: 1,
    icon: "menu-community",
    title: "Community & social hub",
    description: "Join like-minded investors, enterpreneurs, creators and crypto enthusiats all over the world. Our hub is meant to posses the most valuable info about crypto and NFT industry, as well as closed groups, webinars, meetups and many more.",
    soon: false,
    list: []
  },
  {
    id: 2,
    icon: "menu-knowledge",
    title: "Knowledge base",
    description: "Get closed access to our unique knowledge base, with tips and insights from crypto industry leaders and the most acknowledged influencers on WEB 3.0. Hundreds of hours of video content, and thousands of scolar articles about how crypto works, and how can you actually conquer the market.",
    soon: false,
    list: []
  },
  {
    id: 3,
    icon: "menu-calendar",
    title: "Smart reminder",
    description: "Never miss an upcoming presales, events, meetups, webinars, which happen all over the space almost each day. Our sophisticated smart reminder tool will help to stay up to date with all crypto events around the globe.",
    soon: true,
    list: []
  },
  {
    id: 4,
    icon: "menu-launchpad",
    title: "Multi packages of pre-sales",
    description: "Join our multi-launches of complimentary projects. Get access to even more allocation and obtain multi-asset packages with additional benefits.",
    soon: true,
    list: []
  },
  {
    id: 5,
    icon: "menu-staking",
    title: "Staking",
    description: "Earn extra access to our limited sales by stacking your $ALPHAG. The more you stake, the higher allocation you get.",
    soon: true,
    list: []
  },
  {
    id: 6,
    icon: "menu-marketplace",
    title: "Marketplace",
    description: "We are developing robust and community-driven cross-chain marketplace to boost our primary and secondary market. Trading virtual assets has never been so easy.",
    soon: true,
    list: []
  },
  {
    id: 7,
    icon: "menu-dashboard",
    title: "Data-driven analytics",
    description: "Our high-scaled analytic algorthitms evaluate tons of data, generating customs reports, such as:",
    soon: true,
    list: [
      "Projects vitality rate",
      "Community score",
      "Influence rate",
      "Scam score"
    ]
  },
];

export const aboutData: IAboutDataItem[] = [
  {
    id: 1,
    icon: "web",
    title: "Pay for allocation (P4A)",
    description: "Simply stake enough of $ALPHAG tokens to get into an investment tier. The more tokens the higher the tier, the higher the allocation you get.",
    image: image,
  },
  {
    id: 2,
    icon: "web",
    title: "Proof of Allocation (PoA )",
    description: "A place in a leaderboard of 1000 participants who are able to participle in project launches. The leaderboard gets fixed before the sale, based on simple descending order of tokens staked. Those who made it there, participates in the sales.",
    image: image,
  }
];
