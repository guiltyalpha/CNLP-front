import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IProjects, IPartner, IHomeHeroSectionData } from "@models";

class HomeService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getHomeProjectsData = (): Promise<AxiosResponse<IProjects[]>> => {
    if (this.apiService) {
      return this.apiService.get("project");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getHomeHeroSectionData = (): Promise<
    AxiosResponse<IHomeHeroSectionData[]>
  > => {
    if (this.apiService) {
      return this.apiService.get("main");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getHomePartnersData = (): Promise<AxiosResponse<IPartner[]>> => {
    if (this.apiService) {
      return this.apiService.get("partners");
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const homeService = new HomeService();
