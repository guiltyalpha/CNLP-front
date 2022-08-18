import { ISocialTask, IWhitelistForProject } from "./ProjectsType";

export type IWhitelistData = Omit<IWhitelistForProject, "socialTasks">;

export interface ITaskData extends ISocialTask {
  id: number
  isCompleted?: boolean
}

export interface IWhitelistSaveData {
  projectId: number
  fullName: string
  email: string
  wallet: string
  twitter: string
  telegram: string
  reCaptchaToken?: string
}
