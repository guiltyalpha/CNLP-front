import { useMemo, useState } from "react";
import { createContext, useContextSelector  } from "use-context-selector";
import { DateTime } from "luxon";
import { useAccount } from "wagmi";

import { getCountry, LoggerService, HelperService } from "@services";
import { AppContext, ApiContext } from "@context";
import { IAnalyticsData } from "@models";

export const AnalyticsContext = createContext<Partial<IAnalyticsContext>>({});

export interface IAnalyticsContext {
  analyticsData: IAnalyticsData | undefined
  setUserIdentify: React.Dispatch<React.SetStateAction<string | undefined>>
  sendAnalyticsData: (data: any) => void
  getUserData: () => Promise<any>
}

export const AnalyticsProvider = ({ children }: any) => {
  const [userData, setUserData] = useState<IAnalyticsData>();
  const [userIdentify, setUserIdentify] = useState<string | undefined>(localStorage.getItem("cookie-AG") || undefined);
  const { address, connector } = useAccount();

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);
  const postAnalyticsSendData = useContextSelector(ApiContext, state => state.postAnalyticsSendData);

  const analyticsData: any = useMemo(() => {
    if(isWalletConnected) {
      const walletAddress = address;
      const walletType = connector?.name;

      return {
        ...userData,
        cookieAG: userIdentify,
        walletType,
        walletAddress,
      };
    }

    return {
      ...userData,
      cookieAG: userIdentify,
    };
  }, [userData, userIdentify, isWalletConnected]);

  const sendAnalyticsData = async (data: IAnalyticsData) => {
    if(!postAnalyticsSendData) {
      return;
    }

    try {
      await postAnalyticsSendData({
        ...analyticsData,
        ...data
      });
    } catch (error) {
      LoggerService.error("Error during send analitycs data", error);
    }
  };

  const getUserData = async () => {
    const lang = window?.navigator?.language || undefined;
    const cookieAG = localStorage.getItem("cookie-AG") || undefined;
    const cookieGA = HelperService.getCookie("_ga");
    const timezone = DateTime.local().offsetNameShort;
    const country = getCountry();
    const userAgent = window?.navigator?.userAgent || undefined;
    const ipAddressBody: any = await fetch("https://jsonip.com", { mode: "cors" });
    const ipAddress = await ipAddressBody.json();
    const fromAddress = document.referrer || undefined;

    setUserData({
      cookieAG,
      cookieGA,
      lang,
      timezone,
      userAgent,
      ipAddress: ipAddress?.ip,
      country,
      fromAddress,
    });

    return ({
      cookieAG,
      cookieGA,
      lang,
      timezone,
      userAgent,
      ipAddress: ipAddress?.ip,
      country,
      fromAddress
    });
  };

  const value = {
    analyticsData,
    setUserIdentify,
    sendAnalyticsData,
    getUserData,
  };

  return (
    <AnalyticsContext.Provider value={ value }>
      { children }
    </AnalyticsContext.Provider>
  );
};
