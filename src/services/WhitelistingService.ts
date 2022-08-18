import { api, LoggerService } from "@services";
import { IWhitelistForProject, ITaskData, IWhitelistSaveData } from "@models";

export class WhitelistingService {
  public static getSteps(projectLinkTitle: string): Promise<IWhitelistForProject> {
    return api.get(`project/${projectLinkTitle}/whitelist`);
  }

  public static checkWhitelistCandidate(projectId: number, wallet: string): Promise<{ isWalletWhitelisted: boolean }> {
    return api.post("whitelist/candidate/check", { projectId, wallet });
  }

  public static saveWhitelistCandidate(data: IWhitelistSaveData): Promise<{ success: boolean }> {
    return api.post("whitelist/candidate", { ...data });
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
