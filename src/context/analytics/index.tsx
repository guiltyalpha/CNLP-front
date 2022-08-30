import { useMemo, useState } from "react";
import { createContext } from "use-context-selector";
import { DateTime } from "luxon";
import { useAccount } from "wagmi";

import { getCountry, LoggerService, AnalyticsService, HelperService } from "@services";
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
  const { address, connector, isConnected } = useAccount();

  const analyticsData: any = useMemo(() => {
    if(isConnected) {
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
  }, [userData, userIdentify, isConnected]);

  const sendAnalyticsData = async (data: IAnalyticsData) => {
    // console.log("analytics data: ", data);
    if(process.env.REACT_APP_ENVIRONMENT === "prod") {
      return;
    }

    try {
      await AnalyticsService.sendData({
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
