import axios, { AxiosInstance, AxiosResponse } from "axios";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL: baseURL,
      headers: {
        "Content-Type": "application/json",
      }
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

  updateBearer(token: string) {
    (this.axiosInstance.defaults.headers as any).authorization = `Bearer ${token}`;
  }

  removeBearer() {
    delete (this.axiosInstance.defaults.headers as any).authorization;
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
