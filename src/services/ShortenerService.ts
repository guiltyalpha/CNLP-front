import { api } from "@services";
import { IProject } from "@models";

export class ShortenerService {
  public static getShortenerData(param: string): Promise<IProject> {
    return api.shortenerGet(param);
  }
}
