import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IProject, ISignatureData } from "@models";

class ProjectService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getProjectData = (id: string): Promise<AxiosResponse<IProject>> => {
    if (this.apiService) {
      return this.apiService.get(`project/${id}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getProjectAbiData = (
    type: "erc20" | "erc721",
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get(`abi/${type}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getProjectCurrencyAbiData = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postProjectSignatureData = (
    id: number,
    data: { wallet: string; amount: number },
  ): Promise<AxiosResponse<ISignatureData>> => {
    if (this.apiService) {
      return this.apiService.post(`/sale/${id}/transaction`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postProjectFulfilledAllocationData = (
    id: number,
    fulfilledAllocation: number,
    transactionToken: string,
  ): Promise<AxiosResponse<ISignatureData>> => {
    if (this.apiService) {
      return this.apiService.post(`/sale/${id}/fulfilled-allocation`, {
        fulfilledAllocation,
        transactionToken,
      });
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const projectService = new ProjectService();
