import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IProject } from "@models";

class ShortenerService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_SHORTENER_HOST
      ? new ApiService(process.env.REACT_APP_SHORTENER_HOST)
      : null;
  }

  getShortenerData = (param: string): Promise<AxiosResponse<IProject>> => {
    if (this.apiService) {
      return this.apiService.get(param);
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const shortenerService = new ShortenerService();
