import axios, { AxiosInstance, AxiosResponse } from "axios";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      // withCredentials: true,
      baseURL: baseURL,
    });

    this.axiosInstance.interceptors.request.use((config) => {
      (this.axiosInstance.defaults.headers as any).authorization = `Bearer ${sessionStorage.getItem("token")}`;

      return config;
    });

    this.axiosInstance.interceptors.response.use((config) => {
      return config;
    }, async (error) => {
      const originalRequest = error.config;

      if(error.response.status === 401 && error.config && !error.config._isRetry) {
        originalRequest._isRetry = true;

        try {
          const response: any = await axios.get("/refresh");
          localStorage.setItem("token", response.accessToken);

          return this.axiosInstance.request(originalRequest);
        } catch (error) {
          console.log("Authorization error");
        }
      }

      throw error;
    });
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
