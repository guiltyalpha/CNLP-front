import { createRoot } from "react-dom/client";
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

import { WagmiProvider, AnalyticsProvider, AppProvider } from "@context";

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

if (process.env.REACT_APP_ENVIRONMENT === "prod" || process.env.REACT_APP_ENVIRONMENT === "stage") {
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
      release: "0.1.0",
      ignoreErrors: ["ResizeObserver loop limit exceeded"],
    });
  }
}

const rootElement = document.getElementById("root") as HTMLElement;
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(rootElement!);

// Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.
// Google translate error:

// if (typeof Node === "function" && Node.prototype) {
//   // eslint-disable-next-line
//   const originalRemoveChild = Node.prototype.removeChild;
//   //@ts-ignore
//   Node.prototype.removeChild = function(child) {
//     if (child.parentNode !== this) {
//       if (console) {
//         console.error("Cannot remove a child from a different parent", child, this);
//       }

//       return child;
//     }

//     // eslint-disable-next-line
//     // @ts-ignore
//     // eslint-disable-next-line prefer-rest-params
//     return originalRemoveChild.apply(this, arguments);
//   };

//   // eslint-disable-next-line
//   // @ts-ignore
//   // eslint-disable-next-line @typescript-eslint/unbound-method
//   const originalInsertBefore = Node.prototype.insertBefore;
//   //@ts-ignore
//   Node.prototype.insertBefore = function(newNode, referenceNode) {
//     if (referenceNode && referenceNode.parentNode !== this) {
//       if (console) {
//         console.error("Cannot insert before a reference node from a different parent", referenceNode, this);
//       }

//       return newNode;
//     }

//     // eslint-disable-next-line
//     // @ts-ignore
//     // eslint-disable-next-line prefer-rest-params
//     return originalInsertBefore.apply(this, arguments);
//   };
// }

root.render(
  <WagmiProvider>
    <AppProvider>
      <AnalyticsProvider>
        <ThemeProvider theme={ theme }>
          <BrowserRouter>
            <App/>
          </BrowserRouter>
        </ThemeProvider>
      </AnalyticsProvider>
    </AppProvider>
  </WagmiProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
