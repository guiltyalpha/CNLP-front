export enum EProjectStatus {
  OpenWhitelisting = "Whitelisting Open",
  ClosedWhitelisting = "Whitelisting Closed",
  Sale = "Sale",
  Ended = "Ended",
  Live = "Live",
  Applied = "Applied",
  Whitelisted = "Whitelisted",
  NotWhitelisted = "Not Whitelisted",
  NotFunded = "Not Funded",
  Participated = "Participated",
}

export enum ESocialMedia {
  facebook = "facebook",
  twitter = "twitter",
  instagram = "instagram",
  telegram = "telegram",
  discord = "discord",
  reddit = "reddit",
  youtube = "youtube",
  medium = "medium",
}

export interface IProjects {
  id: number;
  previewImage: string;
  subscribeStartAt: string | null;
  subscribeEndAt: string | null;
  projectName: string;
  shortDescription: string;
  projectStartAt: string | null;
  projectEndAt: string | null;
  hardcap: number | null;
  projectCurrency: string | null;
  linkTitle: string | null;
  status: EProjectStatus | null;
  network: string | any;
  isNFT: boolean;
}

export interface ISocialTask {
  id: number;
  socialMedia: ESocialMedia;
  taskTitle: string;
  taskDescription: string;
  actionTitle: string;
  actionLink: string;
}

export interface IWhitelistForProject {
  projectId: number;
  projectName: string;
  projectInfo: string | null;
  basicInfo: string | null;
  socialTasks?: ISocialTask[];
}

export interface IGroupedProjects {
  liveProjects: IProjects[];
  previousProjects: IProjects[];
  upcomingProjects: IProjects[];
}

export interface IMedia {
  discord?: string | null;
  telegram?: string | null;
  instagram?: string | null;
  twitter?: string | null;
  whitepaper?: string | null;
  projectSite?: string | null;
  facebook?: string | null;
  reddit?: string | null;
  youtube?: string | null;
  medium?: string | null;
  github?: string | null;
  linkedin?: string | null;
}

export interface IProjectSale {
  id: number;
  totalSupply: number;
  headImage: string;
  hardCap: number | null;
  minAllocation: number;
  maxAllocation: number;
  pricePerToken: number;
  hideAllocation: boolean;
  hideProgress: boolean;
  precision: number;
  fulfilledAllocation: number;
}

export interface IProject {
  redirectUrl?: string;
  id: number;
  backgroundImage: string;
  subscribeStartAt: string | null;
  subscribeEndAt: string | null;
  projectName: string;
  shortDescription: string;
  media: IMedia[];
  projectDescription: string;
  projectStartAt: string | null;
  projectEndAt: string | null;
  participateButton: string | null;
  bucket: string;
  projectCurrency: string | null;
  tokenSymbol: string;
  tokenAvatar: string;
  isNFT: boolean;
  projectCurrencyAddress: string | null;
  projectAddress: string;
  showStickyMenu: boolean;
  chainId: number;
  projectCurrencyIcon: string;
  status: EProjectStatus | null;
  linkTitle: string;
  projectNetwork: string;
  sales: IProjectSale[];
  whitelist?: IWhitelistForProject | null;
  withWhitelist: boolean;
}

export interface IProjectData {
  project: IProject;
  allowance: number;
}

export interface IProjectApiData {
  accessType: string;
  avatar: string;
  backgroundImage: string;
  creatorName: string;
  hardCap: string;
  id: number;
  maxAllocation: string;
  media: any;
  minAllocation: string;
  projectAddress: string;
  projectCurrency: string;
  projectDescription: string;
  projectEndAt: string;
  projectName: string;
  projectStartAt: string;
  projectType: string;
  raised: string;
  status: string;
  subscribeEndAt: string;
  subscribeStartAt: string;
  tierCondition: any;
  tokenAddress: string;
  tokenSymbol: string;
  totalSupply: number;
  vesting: string;
}
