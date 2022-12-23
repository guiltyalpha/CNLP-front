import { useState } from "react";
import { createContext } from "use-context-selector";
import { AxiosResponse } from "axios";

import { ApiService, LoggerService } from "@services";
import {
  INetwork,
  INonce,
  IToken,
  ISignature,
  IAllocationsData,
  IClaimedAllocation,
  IAnalyticsData,
  IEvent,
  IProject,
  IProjects,
  IHomeHeroSectionData,
  IPartner,
  ISignatureData,
  IWhitelistForProject,
  IIsWhitelisted,
  IWhitelistSaveData,
  IIsWhitelistedStatus,
  ITaskData,
  ILoyaltyProjects,
  ILoyaltyProject,
  TelegramUser,
  IPutInvestor,
  TSocialAuthType,
  TSocialDataType,
} from "@models";

export const ApiContext = createContext<Partial<IApiContext>>({});

export interface IApiContext {
  apiHost: ApiService | null
  apiShortener: ApiService | null
  apiAnalytics: ApiService | null

  getNetworksData: () => Promise<AxiosResponse<INetwork[]>>

  getDashboardAllocationsData: (wallet: string, network: string) => Promise<AxiosResponse<IAllocationsData>>
  getDashboardApplicationsData: (wallet: string) => Promise<any>
  putDashboardUpdateClaimedAllocationData: (data: IClaimedAllocation) => Promise<any>

  postAnalyticsSendData:(data: IAnalyticsData) => Promise<AxiosResponse<any>>

  getEventsData: () => Promise<AxiosResponse<IEvent>>
  getEventData: (link: string) => Promise<AxiosResponse<IEvent>>

  getShortenerData: (param: string) => Promise<AxiosResponse<IProject>>

  getLoyaltyProjectsData: () => Promise<AxiosResponse<ILoyaltyProjects>>
  getLoyaltyProjectData: (linkTitle: string) => Promise<AxiosResponse<ILoyaltyProject>>
  getLoyaltyData: () => Promise<AxiosResponse<any>>
  getLoyaltyEventData: () => Promise<AxiosResponse<IEvent>>
  postLoyaltyTaskCompleted: (id: number, data: any) => Promise<AxiosResponse<any>>
  getLoyaltyScoreboard: (id: string) => Promise<AxiosResponse<any>>

  getAccountUserInfo: () => Promise<AxiosResponse<any>>
  socialEntry: (type: TSocialAuthType, data: TSocialDataType) => Promise<AxiosResponse<any>>
  getSocialEntry: (type: TSocialAuthType) => Promise<AxiosResponse<any>>
  putInvestor: (data: IPutInvestor) => Promise<AxiosResponse<any>>
  twitterLogin: () => Promise<AxiosResponse<any>>
  twitterToken: (data: any) => Promise<AxiosResponse<any>>
  discordLogin: () => Promise<AxiosResponse<any>>
  discordToken: (data: any) => Promise<AxiosResponse<any>>
  telegramLogin: () => Promise<AxiosResponse<any>>
  telegramValidateUserData: (data: TelegramUser) => Promise<AxiosResponse<any>>
  socDisconnect: (type: TSocialAuthType) => Promise<AxiosResponse<any>>

  getHomeProjectsData: () => Promise<AxiosResponse<IProjects[]>>
  getHomeHeroSectionData: () => Promise<AxiosResponse<IHomeHeroSectionData[]>>
  getHomePartnersData: () => Promise<AxiosResponse<IPartner[]>>

  getProjectData: (id: string) => Promise<AxiosResponse<IProject>>
  getProjectAbiData: (type: "erc20" | "erc721") => Promise<AxiosResponse<any>>
  getProjectCurrencyAbiData: () => Promise<AxiosResponse<any>>
  postProjectSignatureData: (id: number, data: { wallet: string, amount: number }) => Promise<AxiosResponse<ISignatureData>>
  postProjectFulfilledAllocationData: (id: number, fulfilledAllocation: number, transactionToken: string) => Promise<AxiosResponse<ISignatureData>>

  getWhitelistingStepsData: (projectLinkTitle: string) => Promise<AxiosResponse<IWhitelistForProject>>
  postWhitelistingCheckCandidate: (projectId: number, wallet: string) => Promise<AxiosResponse<IIsWhitelisted>>
  postWhitelistingSaveCandidate: (data: IWhitelistSaveData) => Promise<AxiosResponse<IIsWhitelistedStatus>>
  whitelistingUpdateSocialTasks: (id: number, list: ITaskData[]) => ITaskData[]
  whitelistingRememberCompletedTask: (list: ITaskData[], name: string) => Array<number>
  whitelistingRestoreCompletedTask: (list: ITaskData[], name: string) => ITaskData[]

  updateBearer: (token: string) => void
  removeBearer: () => void
}

export const ApiProvider = ({ children }: any) => {
  const [apiHost] = useState<ApiService | null>(process.env.REACT_APP_API_HOST
    ? new ApiService(process.env.REACT_APP_API_HOST)
    : null
  );

  const [apiShortener] = useState<ApiService | null>(process.env.REACT_APP_SHORTENER_HOST
    ? new ApiService(process.env.REACT_APP_SHORTENER_HOST)
    : null
  );

  const [apiAnalytics] = useState<ApiService | null>(process.env.REACT_APP_ANALYTICS_HOST
    ? new ApiService(process.env.REACT_APP_ANALYTICS_HOST)
    : null
  );

  // Networks
  const getNetworksData = (): Promise<AxiosResponse<INetwork[]>> => {
    if(apiHost) {
      return apiHost.get<INetwork[]>("networks");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Dashboard
  const getDashboardAllocationsData = (wallet: string, network: string): Promise<AxiosResponse<IAllocationsData>> => {
    if(apiHost) {
      return apiHost.get<IAllocationsData>(`/dashboard/allocations?wallet=${wallet}&network=${network}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getDashboardApplicationsData = (wallet: string): Promise<any> => {
    if(apiHost) {
      return apiHost.get(`/dashboard/applications?wallet=${wallet}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const putDashboardUpdateClaimedAllocationData = (data: IClaimedAllocation): Promise<any> => {
    if(apiHost) {
      return apiHost.put("/dashboard/update-claimed-allocation", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Analytics
  const postAnalyticsSendData = (data: IAnalyticsData ): Promise<AxiosResponse<any>> => {
    if(apiAnalytics) {
      return apiAnalytics.post("/api/event", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Event
  const getEventsData = (): Promise<AxiosResponse<IEvent>> => {
    if(apiHost) {
      return apiHost.get<IEvent>("event");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getEventData = (link: string): Promise<AxiosResponse<IEvent>> => {
    if(apiHost) {
      return apiHost.get<IEvent>(`event/${link}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Shortener
  const getShortenerData = (param: string): Promise<AxiosResponse<IProject>> => {
    if(apiShortener) {
      return apiShortener.get<IProject>(param);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Loyalty
  const getLoyaltyProjectsData = (): Promise<AxiosResponse<ILoyaltyProjects>> => {
    if(apiHost) {
      return apiHost.get<ILoyaltyProjects>("loyalty-projects");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getLoyaltyProjectData = (linkTitle: string): Promise<AxiosResponse<ILoyaltyProject>> => {
    if(apiHost) {
      return apiHost.get<ILoyaltyProject>(`loyalty-project/${linkTitle}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getLoyaltyData = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get<IEvent>("loyalty");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getLoyaltyEventData = (): Promise<AxiosResponse<IEvent>> => {
    if(apiHost) {
      return apiHost.get<IEvent>("loyalty-event");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const postLoyaltyTaskCompleted = (id: number, data: any): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post(`loyalty-tasks/${id}/completed`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getLoyaltyScoreboard = (id: string): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get(`loyalty-project/${id}/scoreboard`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // account
  const getAccountUserInfo = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get("investor");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const socialEntry = (type: TSocialAuthType, data: any): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post(`entry/${ type }`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getSocialEntry = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get(`entry/${ type }`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const putInvestor = (data: IPutInvestor): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.put("investor", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // twitter
  const twitterLogin = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get("twitter/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const twitterToken = (data: any): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post("twitter/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // discord
  const discordLogin = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get("discord/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const discordToken = (data: any): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post("discord/token", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // telegram
  const telegramLogin = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get("telegram/login");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const telegramValidateUserData = (data: TelegramUser): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post("telegram/validate", data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // disconnect
  const socDisconnect = (type: TSocialAuthType): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.post(`${ type }/disconnect`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Home
  const getHomeProjectsData = (): Promise<AxiosResponse<IProjects[]>> => {
    if(apiHost) {
      return apiHost.get<IProjects[]>("project");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getHomeHeroSectionData = (): Promise<AxiosResponse<IHomeHeroSectionData[]>> => {
    if(apiHost) {
      return apiHost.get<IHomeHeroSectionData[]>("main");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getHomePartnersData = (): Promise<AxiosResponse<IPartner[]>> => {
    if(apiHost) {
      return apiHost.get<IPartner[]>("partners");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Project
  const getProjectData = (id: string): Promise<AxiosResponse<IProject>> => {
    if(apiHost) {
      return apiHost.get(`project/${id}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getProjectAbiData = (type: "erc20" | "erc721"): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get(`abi/${type}`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const getProjectCurrencyAbiData = (): Promise<AxiosResponse<any>> => {
    if(apiHost) {
      return apiHost.get("project-currency-abi");
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const postProjectSignatureData = (id: number, data: { wallet: string, amount: number }): Promise<AxiosResponse<ISignatureData>> => {
    if(apiHost) {
      return apiHost.post<ISignatureData>(`/sale/${id}/transaction`, data);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const postProjectFulfilledAllocationData = (id: number, fulfilledAllocation: number, transactionToken: string): Promise<AxiosResponse<ISignatureData>> => {
    if(apiHost) {
      return apiHost.post<ISignatureData>(`/sale/${id}/fulfilled-allocation`, { fulfilledAllocation, transactionToken });
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  // Whitelisting
  const getWhitelistingStepsData = (projectLinkTitle: string): Promise<AxiosResponse<IWhitelistForProject>> => {
    if(apiHost) {
      return apiHost.get<IWhitelistForProject>(`project/${projectLinkTitle}/whitelist`);
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const postWhitelistingCheckCandidate = (projectId: number, wallet: string): Promise<AxiosResponse<IIsWhitelisted>> => {
    if(apiHost) {
      return apiHost.post<IIsWhitelisted>("whitelist/candidate/check", { projectId, wallet });
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const postWhitelistingSaveCandidate = (data: IWhitelistSaveData): Promise<AxiosResponse<IIsWhitelistedStatus>> => {
    if(apiHost) {
      return apiHost.post<IIsWhitelistedStatus>("whitelist/candidate", { ...data });
    }

    return Promise.reject({ message: "Invalid api address" });
  };

  const whitelistingUpdateSocialTasks = (id: number, list: ITaskData[]): ITaskData[] => {
    return list.map((item: ITaskData) => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item);
  };

  const whitelistingRememberCompletedTask = (list: ITaskData[], name: string): Array<number> => {
    const ids = list.reduce((prev, item) => {
      if (item.isCompleted) {
        prev.push(item.id as never);
      }

      return prev;
    }, []);

    sessionStorage.setItem(`a-${name}-tasks`, JSON.stringify(ids));

    return ids;
  };

  const whitelistingRestoreCompletedTask = (list: ITaskData[], name: string): ITaskData[] => {
    let tasks = [...list];
    const savedIds = sessionStorage.getItem(`a-${name}-tasks`);

    if (savedIds) {
      try {
        const ids = JSON.parse(savedIds);

        ids.forEach((id: number) => {
          tasks = whitelistingUpdateSocialTasks(id, tasks);
        });
      } catch (e) {
        LoggerService.error("Error during parsing JSON", e);
      }
    }

    return tasks;
  };

  const updateBearer = (token: string) => {
    if(apiHost) {
      apiHost.updateBearer(token);
    }

    if(apiShortener) {
      apiShortener.updateBearer(token);
    }

    if(apiAnalytics) {
      apiAnalytics.updateBearer(token);
    }
  };

  const removeBearer = () => {
    if(apiHost) {
      apiHost.removeBearer();
    }

    if(apiShortener) {
      apiShortener.removeBearer();
    }

    if(apiAnalytics) {
      apiAnalytics.removeBearer();
    }
  };

  const value = {
    apiHost,
    apiShortener,
    apiAnalytics,

    getNetworksData,

    getDashboardAllocationsData,
    getDashboardApplicationsData,
    putDashboardUpdateClaimedAllocationData,

    postAnalyticsSendData,

    getEventsData,
    getEventData,

    getShortenerData,

    getLoyaltyProjectsData,
    getLoyaltyProjectData,
    getLoyaltyData,
    getLoyaltyEventData,
    postLoyaltyTaskCompleted,
    getLoyaltyScoreboard,

    socialEntry,
    getSocialEntry,
    putInvestor,
    twitterLogin,
    twitterToken,
    discordLogin,
    discordToken,
    telegramLogin,
    telegramValidateUserData,
    socDisconnect,
    getAccountUserInfo,

    getHomeProjectsData,
    getHomeHeroSectionData,
    getHomePartnersData,

    getProjectData,
    getProjectAbiData,
    getProjectCurrencyAbiData,
    postProjectSignatureData,
    postProjectFulfilledAllocationData,

    getWhitelistingStepsData,
    postWhitelistingCheckCandidate,
    postWhitelistingSaveCandidate,
    whitelistingUpdateSocialTasks,
    whitelistingRememberCompletedTask,
    whitelistingRestoreCompletedTask,

    updateBearer,
    removeBearer,
  };

  return (
    <ApiContext.Provider value={ value }>
      { children }
    </ApiContext.Provider>
  );
};
