import OneSignal from "react-onesignal";
import { useEffect, useRef, useMemo } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { useAccount } from "wagmi";
import { v4 as uuidv4 } from "uuid";
import { DateTime } from "luxon";

import { pageName } from "@services";

import { WagmiContext, AnalyticsContext, AppContext } from "@context";

import {
  TermsAndCondition,
  LoyaltyProject,
  PrivacyPolicy,
  Whitelisting,
  OnlineEvent,
  SocialAuth,
  Shortener,
  Dashboard,
  NotFound,
  Launcher,
  Project,
  Loyalty,
  Home,
} from "@pages";

import {
  Icons,
  Sidebar,
  Scroll,
  Header,
  Loader,
  Footer,
  Banner,
  CookiePopup,
  WalletsPopup,
} from "@components";

import st from "./app.module.css";

let firstTime = true;

export const App = () => {
  const location = useLocation();
  const scrollTo = useRef(null);

  const { address, connector } = useAccount();

  const isInitialLoading = useContextSelector(WagmiContext, state => state.isInitialLoading);
  const analyticsData = useContextSelector(AnalyticsContext, state => state.analyticsData);
  const sendAnalyticsData = useContextSelector(AnalyticsContext, state => state.sendAnalyticsData);
  const setUserIdentify = useContextSelector(AnalyticsContext, state => state.setUserIdentify);
  const getUserData = useContextSelector(AnalyticsContext, state => state.getUserData);

  const theme = useContextSelector(AppContext, state => state.theme);
  const isBunnerClosed = useContextSelector(AppContext, state => state.isBunnerClosed);
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);
  const disconnectWallet = useContextSelector(AppContext, state => state.disconnectWallet);

  const sendAnalityc = async () => {
    if(!sendAnalyticsData) {
      return;
    }

    if(firstTime && getUserData) {
      const data = await getUserData();
      const analyticsData = { ...data, type: "Page Visit", currentPageName: pageName(location.pathname) };

      sendAnalyticsData(analyticsData);

      firstTime = false;

      return;
    }

    sendAnalyticsData({ ...analyticsData, type: "Page Visit", currentPageName: pageName(location.pathname) });
  };

  const dayX = useMemo(() => {
    const endDateTimestamp = DateTime.fromISO("2022-09-08");
    const today = DateTime.now();
    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    return dayDifference > 0;
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const cookieAG = localStorage.getItem("cookie-AG");

    if(!cookieAG) {
      const userId = uuidv4();
      localStorage.setItem("cookie-AG", userId);

      if(setUserIdentify) {
        setUserIdentify(userId);
      }
    }

    (async () => {
      if(process && process.env && process.env.REACT_APP_ONE_SIGNAL) {
        await OneSignal.init({ appId: process.env.REACT_APP_ONE_SIGNAL });

        OneSignal.on("subscriptionChange", async (isSubscribed) => {
          if(isSubscribed && getUserData && sendAnalyticsData) {
            const data = await getUserData();
            const userId = await OneSignal.getUserId();
            const analyticsData = { ...data, type: "Push Notification Subs", pushNotofocationId: userId };

            sendAnalyticsData(analyticsData);
          }
        });
      }
    })();
  }, []);

  useEffect(() => {
    if(scrollTo.current && isInitialLoading) {
      (scrollTo as any).current(0);
    }

    sendAnalityc();
  }, [location]);

  useEffect(() => {
    if(isWalletConnected && sendAnalyticsData) {
      const walletAddress = address;
      const walletType = connector?.name;

      sendAnalyticsData({ ...analyticsData, type: "Wallet Connect", walletAddress, walletType });
    }
  }, [isWalletConnected]);

  const handleStorageChange = (e: any) => {
    if(e.key !== "401") {
      return;
    }

    if(disconnectWallet) {
      disconnectWallet();
    }
  };

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <>
      <Icons />
      <CookiePopup />

      { !isInitialLoading ? (
        <Loader />
      ) : (
        <div className={ st.wrapper }>
          { !isBunnerClosed && dayX && <Banner /> }
          <WalletsPopup />

          <Header />

          <div className={ st["content-wrapper"] }>
            { !location.pathname.includes("whitelisting") && <Sidebar /> }

            <div className={ st.content }>
              <Scroll scrollTo={ scrollTo }>
                <Routes>
                  <Route path="/" element={ <Home /> }/>
                  <Route path="/twitter/callback" element={ <SocialAuth />} />
                  <Route path="/discord/callback" element={ <SocialAuth />} />
                  <Route path="/project/:id" element={ <Project /> } />
                  <Route path="/dashboard" element={ <Dashboard /> } />
                  <Route path="/whitelisting/:projectLinkTitle" element={ <Whitelisting /> } />
                  <Route path="/terms-and-condition" element={ <TermsAndCondition /> } />
                  <Route path="/privacy-policy" element={ <PrivacyPolicy /> } />
                  <Route path="/launcher" element={ <Launcher /> } />
                  <Route path="/loyalty" element={ <Loyalty /> } />
                  <Route path="/loyalty/:id" element={ <LoyaltyProject /> } />
                  <Route path="/online-meetup" element={ <OnlineEvent /> } />
                  <Route path="/404" element={ <NotFound />} />
                  <Route path="/:param" element={ <Shortener /> } />
                  <Route path="*" element={ <NotFound /> } />
                </Routes>

                { !location.pathname.includes("whitelisting") && <Footer /> }
              </Scroll>
            </div>
          </div>
        </div>
      ) }
    </>
  );
};
