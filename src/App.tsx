import OneSignal from "react-onesignal";
import { useEffect, useRef } from "react";
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { isDesktop } from "react-device-detect";
import { useContextSelector } from "use-context-selector";

import { LoggerService, AnalyticsService } from "@services";
import { WalletContext } from "@context";
import { RootState } from "@store";

import {
  TermsAndCondition,
  PrivacyPolicy,
  Whitelisting,
  // OnlineEvent,
  Shortener,
  Dashboard,
  NotFound,
  Launcher,
  // AboutUs,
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
  // Banner,
  CookiePopup,
} from "@components";

import st from "./app.module.css";

export const App = () => {
  const location = useLocation();
  const scrollTo = useRef(null);

  const isInitialLoading = useContextSelector(WalletContext, state => state.isInitialLoading);
  const app = useSelector((state: RootState) => state.app);

  useEffect(() => {
    if(scrollTo.current && isInitialLoading) {
      (scrollTo as any).current(0);
    }
  }, [location]);

  useEffect(() => {
    document.body.dataset.theme = app.theme;
  }, [app.theme]);

  useEffect(() => {

    (async () => {
      if(process && process.env && process.env.REACT_APP_ONE_SIGNAL) {
        await OneSignal.init({ appId: process.env.REACT_APP_ONE_SIGNAL });
        // const userId = await OneSignal.getUserId();
        // console.log("userId: ", userId);

        OneSignal.on("subscriptionChange", async (isSubscribed) => {
          if(isSubscribed) {
            const userId = await OneSignal.getUserId();

            // try {
            //   // await AnalyticsService.sendData();
            // } catch (error) {
            //   LoggerService.error("Error during send analitycs data", error);
            // }
          }
        });
      }
    })();
  }, []);

  return (
    <>
      <Icons />
      <CookiePopup />

      { !isInitialLoading ? (
        <Loader />
      ) : (
        <div className={ st.wrapper }>
          {/* { !app.isBunnerClosed && <Banner/> } */}

          <Header />

          <div className={ st["content-wrapper"] }>
            { !location.pathname.includes("whitelisting") && <Sidebar /> }

            <div className={ st.content }>
              <Scroll
                scrollTo={ scrollTo }
                overflow-behavior="{ x: 'h', y: 's' }"
              >
                <div className={ st["pages-wrapper"] }>
                  <Routes>
                    <Route path="/" element={ <Home /> }/>
                    <Route path="/project/:id" element={ <Project /> } />
                    { isDesktop && <Route path="/dashboard" element={ <Dashboard /> } /> }
                    <Route path="/whitelisting/:projectLinkTitle" element={ <Whitelisting /> } />
                    <Route path="/terms-and-condition" element={ <TermsAndCondition /> } />
                    <Route path="/privacy-policy" element={ <PrivacyPolicy /> } />
                    <Route path="/launcher" element={ <Launcher /> } />
                    <Route path="/loyalty" element={ <Loyalty /> } />
                    {/* <Route path="/event/:eventLinkTitle" element={ <Event /> } /> */}
                    {/* <Route path="/online-meetup" element={ <OnlineEvent /> } /> */}
                    {/* <Route path="/about-us" element={ <AboutUs />} /> */}
                    <Route path="/404" element={ <NotFound />} />
                    <Route path="/:param" element={ <Shortener /> } />
                    <Route path="*" element={ <NotFound /> } />
                  </Routes>

                  { !location.pathname.includes("whitelisting") && <Footer /> }
                </div>
              </Scroll>
            </div>
          </div>
        </div>
      ) }
    </>
  );
};
