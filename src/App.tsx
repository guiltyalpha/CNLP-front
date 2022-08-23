import { useEffect,  useRef } from "react";
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { isDesktop } from "react-device-detect";
import { useContextSelector } from "use-context-selector";

import { WalletContext } from "@context";
import { RootState } from "@store";

import {
  TermsAndCondition,
  PrivacyPolicy,
  Whitelisting,
  GlobalEvent,
  Shortener,
  Dashboard,
  NotFound,
  Launcher,
  AboutUs,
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
                    <Route path="/dashboard" element={ <Dashboard /> } />
                    <Route path="/whitelisting/:projectLinkTitle" element={ <Whitelisting /> } />
                    <Route path="/terms-and-condition" element={ <TermsAndCondition /> } />
                    <Route path="/privacy-policy" element={ <PrivacyPolicy /> } />
                    <Route path="/launcher" element={ <Launcher /> } />
                    <Route path="/loyalty" element={ <Loyalty /> } />
                    {/* <Route path="/event/:eventLinkTitle" element={ <Event /> } /> */}
                    <Route path="/global-event" element={ <GlobalEvent /> } />
                    <Route path="/about-us" element={ <AboutUs />} />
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

// Пройтись по проекту підфіксить лінтер.
// Зробити зборку для фронтендера щоб він міг нормально відверстати.
// Сторінка whitelist падає, там якась трабла покі не зрозуміло що саме (можливо конфлікт з лібою)
