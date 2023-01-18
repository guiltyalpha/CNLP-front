import axios, { AxiosInstance, AxiosResponse } from "axios";
import { DateTime } from "luxon";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL: baseURL,
      headers: {
        "Content-Type": "application/json",
      }
    });

    this.axiosInstance.interceptors.request.use((config) => {
      const auD = localStorage.getItem("auD-t");
      const token = localStorage.getItem("au-t");

      if(!auD || !token) {
        return config;
      }

      const now = DateTime.now().toUnixInteger();

      if(config && config.headers) {
        if(+auD > now) {
          config.headers.authorization = `Bearer ${ token }`;
        } else {
          if(config.headers.authorization) {
            delete (config.headers.authorization as any).authorization;
          }
        }
      }

      return config;
    });

    this.axiosInstance.interceptors.response.use(
      (config) => {
        return config;
      },
      (error) => {
        if(error?.response?.status === 401 && error.config) {
          const event = new StorageEvent("storage", {
            key: "401",
            newValue: null
          });
          window.dispatchEvent( event );
        }

        throw error;
      }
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

  delete<T>(uri: string, body= {}): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete(uri, body);
  }
}
