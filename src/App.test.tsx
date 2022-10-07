import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";

import { WagmiProvider, AnalyticsProvider, AppProvider, ApiProvider } from "@context";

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

describe("App tests", () => {
  beforeAll(() => {
    const { getComputedStyle } = window;

    window.getComputedStyle = (elt) => getComputedStyle(elt);
  });

  test("Is app rendered", async () => {
    render(
      <ApiProvider>
        <WagmiProvider>
          <AppProvider>
            <AnalyticsProvider>
              <ThemeProvider theme={ theme }>
                <BrowserRouter>
                  <App />
                </BrowserRouter>
              </ThemeProvider>
            </AnalyticsProvider>
          </AppProvider>
        </WagmiProvider>
      </ApiProvider>
    );

    const svgsPresent = await screen.findByTestId("svgs");
    expect(svgsPresent).toBeInTheDocument();
  });
});
