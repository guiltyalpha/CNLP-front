import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import "lazysizes";
import "overlayscrollbars/css/OverlayScrollbars.css";
import "@splidejs/react-splide/css/core";
import "./index.css";

import reportWebVitals from "./reportWebVitals";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import TagManager from "react-gtm-module";
import { hotjar } from "react-hotjar";
import { install } from "ga-gtag";
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

import { WagmiProvider, AnalyticsProvider } from "@context";

import { store } from "@store";
import { LoggerService } from "./services";
import { App } from "./App";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-family-1)",
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 768,
      md: 1024,
      lg: 1280,
      xl: 1440,
    },
  },
});

console.log("env: ", process.env.REACT_APP_ENVIRONMENT);
console.log("GTM: ", process.env.REACT_APP_GTM);
console.log("GTAG: ", process.env.REACT_APP_GTAG);

if (process.env.REACT_APP_ENVIRONMENT === "prod" || process.env.REACT_APP_ENVIRONMENT === "stage") {
  console.log("ok");

  if(process && process.env && process.env.REACT_APP_GTM) {
    const gtmId = process.env.REACT_APP_GTM || "";

    TagManager.initialize({ gtmId });
  }
}

if (process.env.REACT_APP_ENVIRONMENT === "prod") {
  if(process && process.env && process.env.REACT_APP_GTAG) {
    install(process.env.REACT_APP_GTAG);
  }

  if(process && process.env && process.env.REACT_APP_HJID) {
    const hjid = +process.env.REACT_APP_HJID;

    hotjar.initialize(hjid, hjid);
    LoggerService.log("GTM and Hotjar are initialised");
  }

  if(process && process.env && process.env.REACT_APP_SENTRY_DNS) {
    Sentry.init({
      dsn: process.env.REACT_APP_SENTRY_DNS,
      integrations: [new BrowserTracing()],
      environment: process.env.REACT_APP_ENVIRONMENT,
      tracesSampleRate: 1.0,
    });
  }
}

const rootElement = document.getElementById("root") as HTMLElement;
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(rootElement!);

root.render(
  <WagmiProvider>
    <AnalyticsProvider>
      <Provider store={ store }>
        <ThemeProvider theme={ theme }>
          <BrowserRouter>
            <App/>
          </BrowserRouter>
        </ThemeProvider>
      </Provider>
    </AnalyticsProvider>
  </WagmiProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
