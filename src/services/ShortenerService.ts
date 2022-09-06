import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IProject } from "@models";

export class ShortenerService {
  public static getShortenerData(param: string): Promise<AxiosResponse<IProject>> {
    if(process.env.REACT_APP_SHORTENER_HOST) {
      const api = new ApiService(process.env.REACT_APP_SHORTENER_HOST);

      return api.get<IProject>(param);
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
