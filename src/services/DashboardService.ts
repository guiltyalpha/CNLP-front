import { api } from "@services";
import { IAllocationsData, IClaimedAllocation } from "@models";

export class DashboardService {
  public static getAllocations(wallet: string, network: string): Promise<IAllocationsData> {
    return api.get(`/dashboard/allocations?wallet=${wallet}&network=${network}`);
  }

  public static getApplications(wallet: string): Promise<any> {
    return api.get(`/dashboard/applications?wallet=${wallet}`);
  }

  public static updateClaimedAllocation(data: IClaimedAllocation): Promise<any> {
    return api.put("/dashboard/update-claimed-allocation", data);
  }
}
