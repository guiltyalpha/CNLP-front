import axios, { AxiosInstance } from "axios";

export class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL: baseURL,
    });

    // this.axiosInstance.interceptors.request.use((config) => {
    //   config.headers.authorization = `Bearer ${localStorage.getItem('token')}`;

    //   return config;
    // });

    // this.axiosInstance.interceptors.response.use((config) => {
    //   return config;
    // }, async (error) => {
    //   const originalRequest = error.config;

    //   if(error.response.status === 401 && error.config && !error.config._isRetry) {
    //     originalRequest._isRetry = true;

    //     try {
    //       const response = await axios.get('/refresh');
    //       localStorage.setItem('token', response.accessToken);

    //       return this.axiosInstance.request(originalRequest);
    //     } catch (error) {
    //       console.log('Authorization error');
    //     }
    //   }

    //   throw error;
    // });
  }

  onSuccess(response: any) {
    // console.debug('Request Successful!', response);
    return response.data;
  }

  onError(error: any) {
    // console.error('Request Failed:', error.config);

    if (error.response) {
      console.error("Status:",  error.response.status);
      console.error("Data:",    error.response.data);
      console.error("Headers:", error.response.headers);
    } else {
      console.error("Error Message:", error.message);
    }

    return Promise.reject(error.response || error.message);
  }

  get(uri: string) {
    this.axiosInstance.get(uri)
      .then((response) => this.onSuccess(response))
      .catch((error) => this.onError(error));
  }

  post(uri: string, body = {}) {
    this.axiosInstance.post(uri, body)
      .then((response) => this.onSuccess(response))
      .catch((error) => this.onError(error));
  }

  put(uri: string, body = {}) {
    this.axiosInstance.put(uri, body)
      .then((response) => this.onSuccess(response))
      .catch((error) => this.onError(error));
  }
}
