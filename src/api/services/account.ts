import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import {
  TelegramUser,
  IPutInvestor,
  TSocialAuthType,
  TSocialDataType,
} from "@models";

class AccountService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST ? new ApiService(process.env.REACT_APP_API_HOST) : null;
  }

  socialEntry = (type: TSocialAuthType, data: TSocialDataType): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.post(`entry/${ type }`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  twitterLogin = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get("twitter/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  twitterToken = (data: any): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.post("twitter/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  discordLogin = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get("discord/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  discordToken = (data: any): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.post("discord/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  telegramLogin = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get("telegram/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  telegramValidateUserData = (data: TelegramUser): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.post("telegram/validate", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  socDisconnect = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.post(`${ type }/disconnect`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getAccountUserInfo = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get("investor");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  putInvestor = (data: IPutInvestor): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.put("investor", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getSocialEntry = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get(`entry/${ type }`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  deleteInvestor = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.delete("investor");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getInvestorStatistics = (): Promise<AxiosResponse<any>> => {
    if(this.apiService) {
      return this.apiService.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const accountService = new AccountService();