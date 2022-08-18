import { api } from "@services";
import { IEvent } from "@models";

export class EventService {
  public static getEvents(): Promise<IEvent> {
    return api.get("event");
  }

  public static getEvent(link: string): Promise<IEvent> {
    return api.get(`event/${link}`);
  }

  public static getLoyaltyEvent(): Promise<IEvent> {
    return api.get("loyalty-event");
  }
}
