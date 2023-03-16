import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IEvent, IGetLoyaltyProjects, ILoyaltyProject, Rewards } from "@models";

class LoyaltyService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getLoyaltyProjectsData = (
    params: any,
  ): Promise<AxiosResponse<IGetLoyaltyProjects>> => {
    if (this.apiService) {
      const path = params
        ? `loyalty-projects?${new URLSearchParams(params).toString()}`
        : "loyalty-projects/";

      return this.apiService.get(path);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getLoyaltyProjectData = (
    linkTitle: string,
  ): Promise<AxiosResponse<ILoyaltyProject>> => {
    if (this.apiService) {
      return this.apiService.get(`loyalty-project/${linkTitle}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getLoyaltyData = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("loyalty");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getLoyaltyEventData = (): Promise<AxiosResponse<IEvent>> => {
    if (this.apiService) {
      return this.apiService.get("loyalty-event");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postLoyaltyTaskCompleted = (
    id: number,
    data: any,
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post(`loyalty-tasks/${id}/completed`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getLoyaltyScoreboard = (id: string, page: number, pageSize: number): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get(`loyalty-project/${id}/scoreboard?page=${page}&pageSize=${pageSize}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getOnbordingTasks = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("loyalty-tasks/onboarding");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postClaim = (data: {
    linkTitle: string;
    currentPrizePool: Rewards;
  }): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post(
        `loyalty-project/${data.linkTitle}/claim`,
        data.currentPrizePool,
      );
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const loyaltyService = new LoyaltyService();
