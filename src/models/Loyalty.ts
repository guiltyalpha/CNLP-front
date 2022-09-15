export type TLoyaltyTaskType = "visitLink" | "referralLink" | "fullfiled";
export type TTabs = "Tasks" | "Scoreboard";
export type TStatus = "active" | "done" | "expired";

export interface ILoyaltyTask {
  id: number
  title: string
  description: string
  size: number
  type: TLoyaltyTaskType
  startAt: string
  endAt: string
  status: TStatus
  points: number
  body: {
    link?: string
    redirectLink?: string
    answer?: string
  }
}

export enum ELoyaltyTaskTitle {
  "fullfiled" = "quest",
  "visitLink" = "Visit site",
  "referralLink" = "Refer friend"
}

export enum ELoyaltyTaskSize {
  "fullfiled" = 58,
  "suggestion" = 90,
  "socialInteraction" = 125,
  "referralLink" = 90,
  "visitLink" = 70,
}

export interface ILoyaltyProjects {
  participated: ILoyaltyProject[]
  all: ILoyaltyProject[]
}

export interface ILoyaltyProject {
  id: number
  previewImage: string
  backgroundImage: string
  projectName: string
  shortDescription: string
  projectDescription: string
  startAt: string
  endAt: string
  linkTitle: string
  loyaltyTasks: ILoyaltyTask[]
  taskTypes: TLoyaltyTaskType[]
  media: any
  bucket: string
  tasks: {
    total: number
    done: number
  }
  points: {
    total: number
    earned: number
  }
}

export interface IScore {
  id: number
  place: number
  wallet: string
  points: number
  tasks: {
    goal: string
    score: string
  }
}
