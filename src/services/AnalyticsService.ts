import { api } from "@services";
import { IAnalyticsData } from "@models";

export class AnalyticsService {
  public static sendData(data: IAnalyticsData ): Promise<any> {
    return api.analyticsPost("/api/event", data);
  }
}
