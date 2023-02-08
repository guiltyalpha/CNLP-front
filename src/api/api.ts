import axios, { AxiosInstance, AxiosResponse } from "axios";
import { DateTime } from "luxon";

import { authService } from "@api";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL: baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.axiosInstance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem("au-t");
      const language = localStorage.getItem("lng");

      if (!(accessToken || language) || !config.headers) {
        return config;
      }

      if (accessToken) {
        config.headers.authorization = `Bearer ${accessToken}`;
      }

      if (language) {
        config.headers.language = language;
      }

      return config;
    });

    this.axiosInstance.interceptors.response.use(
      config => {
        return config;
      },
      async error => {
        const originalRequest = error.config;

        const refreshToken = localStorage.getItem("au-rt");

        const now = DateTime.now().toUnixInteger();

        if (
          error?.response?.status === 401 &&
          !originalRequest._retry &&
          refreshToken
        ) {
          originalRequest._retry = true;

          try {
            const { data } = await authService.postAccessToken({
              refreshToken,
            });

            localStorage.setItem("au-t", data.accessToken);

            return this.axiosInstance(originalRequest);
          } catch (error: any) {
            if (error.response && error.response.data) {
              return Promise.reject(error.response.data);
            }

            return Promise.reject(error);
          }
        }

        if (error?.response?.status === 401) {
          const event = new StorageEvent("storage", {
            key: "401",
            newValue: null,
          });
          window.dispatchEvent(event);

          return;
        }

        return Promise.reject(error);
      },
    );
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

  delete<T>(uri: string, body = {}): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete(uri, body);
  }
}
