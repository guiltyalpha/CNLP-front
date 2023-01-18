import { AxiosResponse } from "axios";

import { ApiService } from "@api";
import {
  TelegramUser,
  IPutInvestor,
  TSocialAuthType,
  TSocialDataType,
  I2FaData,
} from "@models";

class AccountService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.REACT_APP_API_HOST
      ? new ApiService(process.env.REACT_APP_API_HOST)
      : null;
  }

  socialEntry = (
    type: TSocialAuthType,
    data: TSocialDataType,
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post(`entry/${type}`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  twitterLogin = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("twitter/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  twitterToken = (data: any): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("twitter/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  discordLogin = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("discord/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  discordToken = (data: any): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("discord/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  telegramLogin = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("telegram/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  telegramValidateUserData = (
    data: TelegramUser,
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("telegram/validate", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  socDisconnect = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post(`${type}/disconnect`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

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

  getSocialEntry = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get(`entry/${type}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  deleteInvestor = (data: any): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.delete("investor", data ? { data } : null);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postInvestor2FaCode = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("investor/2fa/removing-code");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  postInvestor2FaConfirm = (data: I2FaData): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("investor/2fa/removing-confirm", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  getInvestorStatistics = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faEntryCode = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("entry/2fa/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faEntryConfirm = (code: I2FaData): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("entry/2fa/confirm", code);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faEntryRetry = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("entry/2fa/retry");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faConnect = (data: I2FaData): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("2fa/connect", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faConnectConfirm = (data: I2FaData): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("2fa/connect/confirm", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faDisconnect = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("/2fa/disconnect");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faDisconnectConfirm = (data: I2FaData): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("/2fa/disconnect/confirm", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  post2faRetry = (): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("2fa/retry");
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const accountService = new AccountService();
