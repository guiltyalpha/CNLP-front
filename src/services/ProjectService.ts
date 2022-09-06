import { AxiosResponse } from "axios";
import { ApiService } from "@services";
import { IProject, ISignatureData } from "@models";

export class ProjectService {
  public static getProject(id: string): Promise<AxiosResponse<IProject>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get(`project/${id}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getAbi(type: "erc20" | "erc721"): Promise<AxiosResponse<any>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get(`abi/${type}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static getProjectCurrencyAbi(): Promise<AxiosResponse<any>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static postGetSignature(id: number, data: { wallet: string, amount: number }): Promise<AxiosResponse<ISignatureData>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.post<ISignatureData>(`/sale/${id}/transaction`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  }

  public static saveFulfilledAllocation(id: number, fulfilledAllocation: number, transactionToken: string): Promise<AxiosResponse<ISignatureData>> {
    if(process.env.REACT_APP_API_HOST) {
      const api = new ApiService(process.env.REACT_APP_API_HOST);

      return api.post<ISignatureData>(`/sale/${id}/fulfilled-allocation`, { fulfilledAllocation, transactionToken });
    }

    return Promise.reject({ message: "Invalid api address" });
  }
}
