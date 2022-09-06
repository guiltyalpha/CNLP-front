import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IAnalyticsData } from "@models";

export class AnalyticsService {
  public static sendData(data: IAnalyticsData ): Promise<AxiosResponse<any>> {
    if(process.env.REACT_APP_ANALYTICS_HOST) {
      const api = new ApiService(process.env.REACT_APP_ANALYTICS_HOST);

      return api.post("/api/event", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
