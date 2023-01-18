import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { INetwork } from "@models";

class WagmiService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getNetworksData = (): Promise<AxiosResponse<INetwork[]>> => {
    if (this.apiService) {
      return this.apiService.get("networks");
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const wagmiService = new WagmiService();
