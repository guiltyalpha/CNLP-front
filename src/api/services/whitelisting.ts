import { AxiosResponse } from "axios";

import { LoggerService } from "@services";
import { ApiService } from "@api";
import {
  IWhitelistForProject,
  IIsWhitelisted,
  IIsWhitelistedStatus,
  IWhitelistSaveData,
  ITaskData,
} from "@models";

class WhitelistingService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getWhitelistingStepsData = (
    projectLinkTitle: string,
  ): Promise<AxiosResponse<IWhitelistForProject>> => {
    if (this.apiService) {
      return this.apiService.get(`project/${projectLinkTitle}/whitelist`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postWhitelistingCheckCandidate = (
    projectId: number,
    wallet: string,
  ): Promise<AxiosResponse<IIsWhitelisted>> => {
    if (this.apiService) {
      return this.apiService.post("whitelist/candidate/check", {
        projectId,
        wallet,
      });
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postWhitelistingSaveCandidate = (
    data: IWhitelistSaveData,
  ): Promise<AxiosResponse<IIsWhitelistedStatus>> => {
    if (this.apiService) {
      return this.apiService.post("whitelist/candidate", { ...data });
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  whitelistingUpdateSocialTasks = (
    id: number,
    list: ITaskData[],
  ): ITaskData[] => {
    return list.map((item: ITaskData) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item,
    );
  };

  whitelistingRememberCompletedTask = (
    list: ITaskData[],
    name: string,
  ): Array<number> => {
    const ids = list.reduce((prev, item) => {
      if (item.isCompleted) {
        prev.push(item.id as never);
      }

      return prev;
    }, []);

    sessionStorage.setItem(`a-${name}-tasks`, JSON.stringify(ids));

    return ids;
  };

  whitelistingRestoreCompletedTask = (
    list: ITaskData[],
    name: string,
  ): ITaskData[] => {
    let tasks = [...list];
    const savedIds = sessionStorage.getItem(`a-${name}-tasks`);

    if (savedIds) {
      try {
        const ids = JSON.parse(savedIds);

        ids.forEach((id: number) => {
          tasks = this.whitelistingUpdateSocialTasks(id, tasks);
        });
      } catch (e) {
        LoggerService.error("Error during parsing JSON", e);
      }
    }

    return tasks;
  };
}

export const whitelistingService = new WhitelistingService();
