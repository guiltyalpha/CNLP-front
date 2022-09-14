export type TLoyaltyTask = "quest" | "suggestion" | "social interaction" | "refer friend" | "visit site";
export type TTabs = "Tasks" | "Scoreboard";
export type TStatus = "active" | "done" | "expired";

export interface ILoyaltyTask {
  title: TLoyaltyTask
  size: number
}

export enum ELoyaltyTaskSize {
  "quest" = 58,
  "suggestion" = 90,
  "social interaction" = 125,
  "refer friend" = 90,
  "visit site" = 74,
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
  taskTypes: TLoyaltyTask[]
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
