import { api } from "@services";
import { IEvent } from "@models";

export class LoyaltyService {
  public static getLoyaltyEvent(): Promise<IEvent> {
    return api.get("loyalty-event");
  }
}
