import axios, { AxiosInstance, AxiosResponse } from "axios";
import { signMessage } from "wagmi/actions";

import {
  INonce,
  IToken,
} from "@models";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      // withCredentials: true,
      baseURL: baseURL,
      headers: {
        "Content-Type": "application/json",
      }
    });

    // Each request
    // this.axiosInstance.interceptors.request.use((config) => {
    //   const token = sessionStorage.getItem("token");

    //   (this.axiosInstance.defaults.headers as any).authorization = sessionStorage.getItem("token");

    //   return config;
    // });

    // this.axiosInstance.interceptors.response.use(
    //   (config) => {
    //     return config;
    //   },
    //   async (error) => {
    //     const originalRequest = error.config;
    //     const wallet = localStorage.getItem("aw");

    //     if(wallet && error.response.status === 401 && error.config && !error.config._isRetry) {
    //       originalRequest._isRetry = true;

    //       try {
    //         const { data: nonceData } = await this.axiosInstance.get<INonce>(`/auth/${wallet.toLocaleLowerCase()}/nonce`);
    //         const message = `Welcome to AlphaGuilty! \n\nClick to sign in and accept the AlphaGuilty Terms of Service: \nhttps://alphaguilty.io/terms-and-condition \n\nThis request will not trigger a blockchain transaction or cost any gas fees. \n\nYour authentication status will reset after 24 hours. \n\nWallet address: \n${wallet.toLocaleLowerCase()} \n\nNonce: \n${nonceData.nonce}`;

    //         const signature = await signMessage({ message: message });
    //         const { data: authData } = await this.axiosInstance.post<IToken>(`/auth/${wallet.toLocaleLowerCase()}/signature`, { signature });

    //         this.updateBearer(authData.token);
    //         originalRequest.headers.authorization = `Bearer ${authData.token}`;
    //         localStorage.setItem("au", authData.token);

    //         return this.axiosInstance.request(originalRequest);
    //       } catch (error) {
    //         console.log("Re auth error");
    //         throw error;
    //       }
    //     }

    //     throw error;
    //   }
    // );
  }

  updateBearer(token: string) {
    (this.axiosInstance.defaults.headers as any).authorization = `Bearer ${token}`;
  }

  get<T>(uri: string): Promise<AxiosResponse<T>> {
    return this.axiosInstance.get(uri);
  }

  post<T>(uri: string, body = {}): Promise<AxiosResponse<T>> {
    return this.axiosInstance.post(uri, body);
  }

  put<T>(uri: string, body = {}): Promise<AxiosResponse<T>> {
    return this.axiosInstance.put(uri, body);
  }
}
