import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useLocation } from "react-router-dom";

import { WagmiProvider, AnalyticsProvider, AppProvider, ApiProvider } from "@context";
import { server } from "../../mock/server";

import { App } from "../../App";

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

export const LocationDisplay = () => {
  const location = useLocation();

  return <div data-testid="location-display">{location.pathname}</div>;
};

describe("Whitelisting tests", () => {
  beforeAll(() => {
    server.listen();

    const { getComputedStyle } = window;

    window.getComputedStyle = (elt) => getComputedStyle(elt);
  });
  afterEach(() => server.restoreHandlers());
  afterAll(() => server.close());

  test("Whitelist page rendered", async () => {
    render(
      <ApiProvider>
        <WagmiProvider>
          <AppProvider>
            <AnalyticsProvider>
              <ThemeProvider theme={ theme }>
                <MemoryRouter initialEntries={["/whitelisting/whitelist-1"]}>
                  <App/>
                </MemoryRouter>
              </ThemeProvider>
            </AnalyticsProvider>
          </AppProvider>
        </WagmiProvider>
      </ApiProvider>
    );

    const whitelistTitle = await screen.findByText("Whitelist 1 whitelist");
    expect(whitelistTitle).toBeInTheDocument();
  });

  test("Whitelist form fields is empty by default", async () => {
    render(
      <ApiProvider>
        <WagmiProvider>
          <AppProvider>
            <AnalyticsProvider>
              <ThemeProvider theme={ theme }>
                <MemoryRouter initialEntries={["/whitelisting/whitelist-1"]}>
                  <App/>
                </MemoryRouter>
              </ThemeProvider>
            </AnalyticsProvider>
          </AppProvider>
        </WagmiProvider>
      </ApiProvider>
    );

    const nameField = await screen.findByPlaceholderText("Your name");
    const emailField = await screen.findByPlaceholderText("Email address");
    const walletField = await screen.findByPlaceholderText("Wallet address");
    const socialFields = await screen.findAllByPlaceholderText("@account");

    expect((nameField as HTMLInputElement).value).toBe("");
    expect((emailField as HTMLInputElement).value).toBe("");
    expect((walletField as HTMLInputElement).value).toBe("");
    expect((socialFields[0] as HTMLInputElement).value).toBe("");
    expect((socialFields[1] as HTMLInputElement).value).toBe("");
  });
});
