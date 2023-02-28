import { useMemo, lazy, Suspense, useEffect, useRef } from "react";
import {
  Route,
  Routes,
  useLocation,
  Navigate,
  useSearchParams,
} from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { useAccount, useConnect } from "wagmi";
import OneSignal from "react-onesignal";
import { DateTime } from "luxon";

import { pageName } from "@services";

import {
  WagmiContext,
  AnalyticsContext,
  AppContext,
  TranslatorContext,
  LANGUAGES,
  ErrorBoundary,
} from "@context";

const Home = lazy(() => import("@pages/home"));
const Quest = lazy(() => import("@pages/quest"));
const Login = lazy(() => import("@pages/login"));
const SignUp = lazy(() => import("@pages/sign-up"));
const SocialAuth = lazy(() => import("@pages/social-auth"));
const Project = lazy(() => import("@pages/project"));
const Dashboard = lazy(() => import("@pages/dashboard"));
const Whitelisting = lazy(() => import("@pages/whitelisting"));
const PrivacyPolicy = lazy(() => import("@pages/privacy-policy"));
const TermsAndCondition = lazy(() => import("@pages/terms-and-condition"));
const TwitterSpace2Event = lazy(() => import("@pages/events/twitterspace2"));
const OnlineEvent = lazy(() => import("@pages/events/online-event"));
const LoyaltyProject = lazy(() => import("@pages/loyalty-project"));
const ReferralInvite = lazy(() => import("@pages/referral-invite"));
const QuestProject = lazy(() => import("@pages/quest-project"));
const Shortener = lazy(() => import("@pages/shortener"));
const NotFound = lazy(() => import("@pages/not-found"));
const Launcher = lazy(() => import("@pages/launcher"));
const Referral = lazy(() => import("@pages/referral"));
const Account = lazy(() => import("@pages/account"));
const CookiesPolicy = lazy(() => import("@pages/cookies-policy"));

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
  AccountSidebar,
  OnbordingPopup,
  ReferralPopupResult,
  InviteReferralsPopup,
  RestrictionForWalletPopup,
  RestrictionForCreationPopup,
} from "@components";

import { bunnerDayEnd } from "@models";
import { amplitude } from "@analytics";

import st from "./app.module.css";

export const App = () => {
  const location = useLocation();
  const scrollTo = useRef(null);

  const [searchParams] = useSearchParams();

  const { address, connector, isConnected } = useAccount();
  const { isError } = useConnect();

  const isWagmiLoaded = useContextSelector(
    WagmiContext,
    state => state.isWagmiLoaded,
  );
  const isAnalyticsDataLoaded = useContextSelector(
    AnalyticsContext,
    state => state.isAnalyticsDataLoaded,
  );
  const isAccountLoaded = useContextSelector(
    AppContext,
    state => state.isAccountLoaded,
  );

  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );

  const isWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isWalletPopupOpen,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const theme = useContextSelector(AppContext, state => state.theme);
  const isBunnerClosed = useContextSelector(
    AppContext,
    state => state.isBunnerClosed,
  );
  const disconnectAccount = useContextSelector(
    AppContext,
    state => state.disconnectAccount,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const language = useContextSelector(
    TranslatorContext,
    state => state.language,
  );

  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const setSourceInfoItem = useContextSelector(
    AppContext,
    state => state.setSourceInfoItem,
  );

  useEffect(() => {
    if (!setSourceInfoItem) {
      return;
    }
    const campaign_source = searchParams.get("campaign_source");
    const campaign_name = searchParams.get("campaign_name");
    const campaign_creative = searchParams.get("campaign_creative");

    if (campaign_source) {
      localStorage.setItem("campaign_source", campaign_source);
      setSourceInfoItem("campaign_source", campaign_source);
    }
    if (campaign_name) {
      localStorage.setItem("campaign_name", campaign_name);
      setSourceInfoItem("campaign_name", campaign_name);
    }
    if (campaign_creative) {
      localStorage.setItem("campaign_creative", campaign_creative);
      setSourceInfoItem("campaign_creative", campaign_creative);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!setSourceInfoItem) {
      return;
    }
    const campaign_source = localStorage.getItem("campaign_source");
    const campaign_name = localStorage.getItem("campaign_name");
    const campaign_creative = localStorage.getItem("campaign_creative");

    if (campaign_source) {
      setSourceInfoItem("campaign_source", campaign_source);
    }
    if (campaign_name) {
      setSourceInfoItem("campaign_name", campaign_name);
    }
    if (campaign_creative) {
      setSourceInfoItem("campaign_creative", campaign_creative);
    }
  }, [searchParams]);

  useEffect(() => {
    if (language === LANGUAGES.uk.value) {
      document.documentElement.style.setProperty(
        "--font-family-1",
        "var(--plex-sans)",
      );
    } else {
      document.documentElement.style.setProperty(
        "--font-family-1",
        "var(--space-grotesk)",
      );
    }
  }, []);

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const isShowBunner = useMemo(() => {
    const endDateTimestamp = DateTime.fromISO(bunnerDayEnd);
    const today = DateTime.now();
    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    return dayDifference > 0;
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    (async () => {
      if (process && process.env && process.env.REACT_APP_ONE_SIGNAL) {
        await OneSignal.init({ appId: process.env.REACT_APP_ONE_SIGNAL });

        OneSignal.on("subscriptionChange", async isSubscribed => {
          if (isSubscribed && sendAnalyticsData) {
            const userId = await OneSignal.getUserId();

            amplitude.captureEvent({
              eventType: "Push Notification Subs",
              eventOptions: {
                push_notification_id: userId || "",
                previous_page: prevLocation?.current || "unknown",
                current_page: location.pathname,
                is_wallet_connected: Boolean(isWalletConnected),
                is_logined: Boolean(accountInfo?.connected),
                campaign_source: sourceInfo?.campaign_source || "unknown",
                campaign_name: sourceInfo?.campaign_name || "unknown",
                campaign_creative: sourceInfo?.campaign_creative || "unknown",
                user_creation_time:
                  accountInfo?.investorCreatingTime || "unknown",
                active_quests: accountInfo?.activeQuests || 0,
              },
              userId: accountInfo?.analytics_id,
            });

            sendAnalyticsData({
              ...userData,
              type: "Push Notification Subs",
              pushNotofocationId: userId || "",
            });
          }
        });
      }
    })();
  }, [userData]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    if (
      scrollTo.current &&
      isWagmiLoaded &&
      isAnalyticsDataLoaded &&
      isAccountLoaded
    ) {
      if (location.pathname !== "/quest") {
        (scrollTo as any).current(0);
      }
    }

    amplitude.captureEvent({
      eventType: "Page Visit",
      eventOptions: {
        previous_page: prevLocation?.current || "unknown",
        current_page: location.pathname,
        is_wallet_connected: Boolean(isWalletConnected),
        is_logined: Boolean(accountInfo?.connected),
        campaign_source: sourceInfo?.campaign_source || "unknown",
        campaign_name: sourceInfo?.campaign_name || "unknown",
        campaign_creative: sourceInfo?.campaign_creative || "unknown",
        user_creation_time: accountInfo?.investorCreatingTime || "unknown",
        active_quests: accountInfo?.activeQuests || 0,
      },
      userId: accountInfo?.analytics_id,
    });

    if (
      sendAnalyticsData &&
      location.pathname !== "/:param" &&
      location.pathname !== "/twitter/callback" &&
      location.pathname !== "/discord/callback" &&
      location.pathname !== "/google/callback" &&
      location.pathname !== "/referral-invite" &&
      location.pathname !== "/404"
    ) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      sendAnalyticsData({
        ...userData,
        type: "Page Visit",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });
    }
  }, [location, userData]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    if (isWalletPopupOpen?.status && sendAnalyticsData) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect click - Init",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect click - Init",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });
    }
  }, [isWalletPopupOpen, userData]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    if (isConnected && connector && sendAnalyticsData) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect - done",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect - done",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });
    }
  }, [isConnected, connector, userData]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    if (isError && sendAnalyticsData) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect - done",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect - done",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });
    }
  }, [isError, userData]);

  useEffect(() => {
    if (!userData) {
      return;
    }

    if (isWalletConnected && sendAnalyticsData) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Verify - done",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Verify - done",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: isWalletConnected,
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });
    }
  }, [isWalletConnected, userData]);

  const handleStorageChange = (e: any) => {
    if (e.key !== "401") {
      return;
    }

    if (disconnectAccount) {
      disconnectAccount();
    }
  };

  return (
    <>
      <Icons />
      <CookiePopup />

      {!isWagmiLoaded || !isAnalyticsDataLoaded || !isAccountLoaded ? (
        <Loader />
      ) : (
        <div className={st.wrapper}>
          {!isBunnerClosed && isShowBunner && <Banner />}
          <RestrictionForCreationPopup />
          <RestrictionForWalletPopup />
          <InviteReferralsPopup />
          <ReferralPopupResult />
          <OnbordingPopup />
          <WalletsPopup />

          <Header />

          <div className={st["content-wrapper"]}>
            {!location.pathname.includes("whitelisting") && <Sidebar />}
            {<AccountSidebar />}

            <div className={st.content}>
              <Scroll scrollTo={scrollTo}>
                <Suspense
                  fallback={
                    <>
                      <div
                        className="background-other"
                        style={{ position: "relative" }}
                      >
                        <Loader />
                      </div>
                    </>
                  }
                >
                  <ErrorBoundary>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route
                        path="/twitter/callback"
                        element={<SocialAuth />}
                      />
                      <Route
                        path="/discord/callback"
                        element={<SocialAuth />}
                      />
                      <Route path="/google/callback" element={<SocialAuth />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/sign-up" element={<SignUp />} />
                      <Route path="/project/:id" element={<Project />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route
                        path="/whitelisting/:projectLinkTitle"
                        element={<Whitelisting />}
                      />
                      <Route
                        path="/terms-and-condition"
                        element={<TermsAndCondition />}
                      />
                      <Route
                        path="/privacy-policy"
                        element={<PrivacyPolicy />}
                      />
                      <Route
                        path="/cookies-policy"
                        element={<CookiesPolicy />}
                      />
                      <Route path="/alpha-launcher" element={<Launcher />} />
                      <Route path="/account" element={<Account />} />
                      <Route
                        path="/loyalty"
                        element={<Navigate to="/quest" replace />}
                      />
                      <Route path="/loyalty/:id" element={<LoyaltyProject />} />
                      <Route path="/quest" element={<Quest />} />
                      <Route path="/quest/:id" element={<QuestProject />} />
                      <Route
                        path="/events/online-meetup"
                        element={<OnlineEvent />}
                      />
                      <Route
                        path="/events/twitterspace2"
                        element={<TwitterSpace2Event />}
                      />
                      <Route
                        path="/referral-invite"
                        element={<ReferralInvite />}
                      />
                      <Route path="/referral" element={<Referral />} />
                      <Route path="/404" element={<NotFound />} />
                      <Route path="/:param" element={<Shortener />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </ErrorBoundary>

                  {!location.pathname.includes("whitelisting") && <Footer />}
                </Suspense>
              </Scroll>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
