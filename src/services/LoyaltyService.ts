import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IEvent } from "@models";

export class LoyaltyService {
  public static getLoyaltyEvent(): Promise<AxiosResponse<IEvent>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IEvent>("loyalty-event");
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
