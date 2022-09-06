import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IPartner, IProjects, IHeroSectionData } from "@models";

export class HomeService {
  public static getProjects(): Promise<AxiosResponse<IProjects[]>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IProjects[]>("project");
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getHeroSection(): Promise<AxiosResponse<IHeroSectionData[]>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IHeroSectionData[]>("main");
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getPartners(): Promise<AxiosResponse<IPartner[]>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IPartner[]>("partners");
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
