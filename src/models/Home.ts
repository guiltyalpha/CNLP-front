export interface IHomeHeroSectionData {
  createdAt: string
  description: string
  linkTitle: string
  image: string
  projectId: number
  projectName: string
  priorityNumber: number
  status: boolean
  updatedAt: string
}

export interface IEcosystemItem {
  id: number
  title: string
  description: string
  status: "active" | "new" | "soon"
  type: "self" | "redirect"
  statusText: string
  path?: string
  icon?: string
}

export const Ecosystem: IEcosystemItem[] = [
  {
    id: 1,
    title: "Multichain launcher",
    description: "Guaranteed & lottery-free allocations for real users",
    status: "active",
    statusText: "",
    path: "/launcher",
    type: "self",
    icon: "ecosystem-launcher",
  },
  {
    id: 2,
    title: "AlphaLoyalty",
    description: "Earn crypto, allocations, and gifts with $0 investment",
    status: "active",
    statusText: "",
    path: "/loyalty",
    type: "self",
    icon: "ecosystem-loyalty",
  },
  {
    id: 3,
    title: "Accelerator",
    description: "White-label services to create blockchain startup or presale from scratch",
    status: "active",
    statusText: "",
    path: "https://go.alphaguilty.io/getintouch",
    type: "redirect",
    icon: "ecosystem-accelerator",
  },
  {
    id: 4,
    title: "AlphaBox",
    description: "Multi-packages of presales - get 3+ high-valued assets in one sale, boosting your portfolio",
    status: "soon",
    statusText: "SOON",
    path: "/",
    type: "self",
    icon: "ecosystem-alphabox",
  },
  {
    id: 5,
    title: "AlphaReminder",
    description: "Never miss upcoming presales, events, meetups, and webinars, which happen all over the space almost every day",
    status: "soon",
    statusText: "SOON",
    path: "/",
    type: "self",
    icon: "ecosystem-alphareminder",
  },
  {
    id: 6,
    title: "NFT Marketplace",
    description: "Keep boosting your sales with our scalable and community-driven market",
    status: "soon",
    statusText: "SOON",
    path: "/",
    type: "self",
    icon: "ecosystem-marketplace",
  },
];
