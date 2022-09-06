import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IEvent } from "@models";

export class EventService {
  public static getEvents(): Promise<AxiosResponse<IEvent>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IEvent>("event");
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getEvent(link: string): Promise<AxiosResponse<IEvent>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IEvent>(`event/${link}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
