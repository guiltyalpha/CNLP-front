import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IAnalyticsData } from "@models";

class AnalyticsService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_ANALYTICS_HOST
      ? new ApiService(process.env.REACT_APP_ANALYTICS_HOST)
      : null;
  }

  postAnalyticsSendData = (
    data: IAnalyticsData,
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("/api/event", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const analyticService = new AnalyticsService();
