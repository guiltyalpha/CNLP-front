import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IAllocationsData, IClaimedAllocation } from "@models";

export class DashboardService {
  public static getAllocations(wallet: string, network: string): Promise<AxiosResponse<IAllocationsData>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get<IAllocationsData>(`/dashboard/allocations?wallet=${wallet}&network=${network}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getApplications(wallet: string): Promise<any> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get(`/dashboard/applications?wallet=${wallet}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static updateClaimedAllocation(data: IClaimedAllocation): Promise<any> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.put("/dashboard/update-claimed-allocation", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
