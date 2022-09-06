import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { INetwork } from "@models";

export class NetworksService {
  public static getNetworks(): Promise<AxiosResponse<INetwork[]>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<INetwork[]>("networks");
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
