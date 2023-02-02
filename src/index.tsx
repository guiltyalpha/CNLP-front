import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { i18n } from "@lingui/core";
import { en, uk, vi, es } from "make-plural/plurals";

import "lazysizes";
import "overlayscrollbars/css/OverlayScrollbars.css";
import "@splidejs/react-splide/css/core";
import "react-phone-input-2/lib/style.css";
import "./index.css";

import reportWebVitals from "./reportWebVitals";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import TagManager from "react-gtm-module";
import { hotjar } from "react-hotjar";
import { install } from "ga-gtag";
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

import {
  WagmiProvider,
  AnalyticsProvider,
  AppProvider,
  TranslatorProvider,
  DEFAULT_LOCALE,
} from "@context";

import { LoggerService } from "@services";
import { amplitude } from "@analytics";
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

if (
  process.env.REACT_APP_ENVIRONMENT === "prod" ||
  process.env.REACT_APP_ENVIRONMENT === "stage"
) {
  if (process && process.env) {
    if (process.env.REACT_APP_GTM) {
      const gtmId = process.env.REACT_APP_GTM || "";

      TagManager.initialize({ gtmId });
    }
    amplitude.initialize();
  }
}

amplitude.initialize();

if (process.env.REACT_APP_ENVIRONMENT === "prod") {
  if (process && process.env && process.env.REACT_APP_GTAG) {
    install(process.env.REACT_APP_GTAG);
  }

  if (process && process.env && process.env.REACT_APP_HJID) {
    const hjid = +process.env.REACT_APP_HJID;

    hotjar.initialize(hjid, hjid);
    LoggerService.log("GTM and Hotjar are initialised");
  }

  if (process && process.env && process.env.REACT_APP_SENTRY_DNS) {
    Sentry.init({
      dsn: process.env.REACT_APP_SENTRY_DNS,
      integrations: [new BrowserTracing()],
      environment: process.env.REACT_APP_ENVIRONMENT,
      tracesSampleRate: 1.0,
      release: "0.1.0",
      ignoreErrors: ["ResizeObserver loop limit exceeded"],
    });
  }
}

// We have to load and activate the default locale before dynamic loading
i18n.loadLocaleData({
  en: { plurals: en },
  uk: { plurals: uk },
  vi: { plurals: vi },
  es: { plurals: es },
});
i18n.load(DEFAULT_LOCALE, {});
i18n.activate(DEFAULT_LOCALE);

const rootElement = document.getElementById("root") as HTMLElement;
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(rootElement!);

root.render(
  <TranslatorProvider>
    <WagmiProvider>
      <AppProvider>
        <AnalyticsProvider>
          <ThemeProvider theme={theme}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ThemeProvider>
        </AnalyticsProvider>
      </AppProvider>
    </WagmiProvider>
  </TranslatorProvider>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
