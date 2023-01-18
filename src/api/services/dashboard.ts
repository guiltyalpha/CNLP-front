import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IAllocationsData, IClaimedAllocation } from "@models";

class DashboardService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getDashboardAllocationsData = (
    wallet: string,
    network: string,
  ): Promise<AxiosResponse<IAllocationsData>> => {
    if (this.apiService) {
      return this.apiService.get(
        `/dashboard/allocations?wallet=${wallet}&network=${network}`,
      );
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getDashboardApplicationsData = (wallet: string): Promise<any> => {
    if (this.apiService) {
      return this.apiService.get(`/dashboard/applications?wallet=${wallet}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  putDashboardUpdateClaimedAllocationData = (
    data: IClaimedAllocation,
  ): Promise<any> => {
    if (this.apiService) {
      return this.apiService.put("/dashboard/update-claimed-allocation", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const dashboardService = new DashboardService();
