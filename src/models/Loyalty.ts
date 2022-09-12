export type TLoyaltyTask = "quest" | "suggestion" | "social interaction" | "refer friend" | "visit site";
export type TTabs = "Tasks" | "Scoreboard";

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

// export interface ILoyaltyProject {
//   id: number
//   title: string
//   labels: TLoyaltyTask[]
//   goal: number
//   score?: number
//   points: number
// }

export interface ILoyaltyProject {
  id: number
  previewImage: string
  projectName: string
  shortDescription: string
  startAt: string
  endAt: string
  linkTitle: string
  loyaltyTasks: ILoyaltyTask[]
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
