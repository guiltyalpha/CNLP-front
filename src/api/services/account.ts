import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import { IPutInvestor } from "@models";

class AccountService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  getAccountUserInfo = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("investor");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  putInvestor = (data: IPutInvestor): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.put("investor", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  deleteInvestor = (data: any): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.delete("investor", data ? { data } : null);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getInvestorStatistics = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postAddReferral = (data: { code: string }): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("referral", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  putClaimReferralTokens = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.put("claim-referral-tokens");
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const accountService = new AccountService();
