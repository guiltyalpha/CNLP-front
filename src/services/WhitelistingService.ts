import { AxiosResponse } from "axios";
import { ApiService, LoggerService } from "@services";
import { IWhitelistForProject, ITaskData, IWhitelistSaveData } from "@models";

interface IIsWhitelisted {
  isWalletWhitelisted: boolean
}

interface IIsWhitelistedStatus {
  success: boolean
}

export class WhitelistingService {
  public static getSteps(projectLinkTitle: string): Promise<AxiosResponse<IWhitelistForProject>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IWhitelistForProject>(`project/${projectLinkTitle}/whitelist`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static checkWhitelistCandidate(projectId: number, wallet: string): Promise<AxiosResponse<IIsWhitelisted>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.post<IIsWhitelisted>("whitelist/candidate/check", { projectId, wallet });
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static saveWhitelistCandidate(data: IWhitelistSaveData): Promise<AxiosResponse<IIsWhitelistedStatus>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.post<IIsWhitelistedStatus>("whitelist/candidate", { ...data });
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static updateSocialTasks(id: number, list: ITaskData[]): ITaskData[] {
    return list.map((item: ITaskData) => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item);
  }

  public static rememberCompletedTask(list: ITaskData[], name: string): Array<number> {
    const ids = list.reduce((prev, item) => {
      if (item.isCompleted) {
        prev.push(item.id as never);
      }

      return prev;
    }, []);

    sessionStorage.setItem(`a-${name}-tasks`, JSON.stringify(ids));

    return ids;
  }

  public static restoreCompletedTask(list: ITaskData[], name: string): ITaskData[] {
    let tasks = [...list];
    const savedIds = sessionStorage.getItem(`a-${name}-tasks`);

    if (savedIds) {
      try {
        const ids = JSON.parse(savedIds);

        ids.forEach((id: number) => {
          tasks = this.updateSocialTasks(id, tasks);
        });
      } catch (e) {
        LoggerService.error("Error during parsing JSON", e);
      }
    }

    return tasks;
  }
}
