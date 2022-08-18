import { api } from "@services";
import { INetwork } from "@models";

export class NetworksService {
  public static getNetworks(): Promise<INetwork[]> {
    return api.get("networks");
  }
}
