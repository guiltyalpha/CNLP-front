import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Scroll,
  Button,
  Icon,
} from "@components";
import { AppContext } from "@context";
import { TAccountTabs } from "@models";

import { Wallet } from "./components/wallet";

import st from "./account-sidebar.module.css";

export const AccountSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isAccountMenuOpen = useContextSelector(AppContext, state => state.isAccountMenuOpen);
  const accountPageActiveTab = useContextSelector(AppContext, state => state.accountPageActiveTab);
  const setAccountPageActiveTab = useContextSelector(AppContext, state => state.setAccountPageActiveTab);
  const setIsAccountMenuOpen = useContextSelector(AppContext, state => state.setIsAccountMenuOpen);

  const disconnectAccount = useContextSelector(AppContext, state => state.disconnectAccount);
  const setIsInviteReferralsPopupOpen = useContextSelector(AppContext, state => state.setIsInviteReferralsPopupOpen);

  const handleClick = (activeTab: TAccountTabs ) => {
    if(!setAccountPageActiveTab || !setIsAccountMenuOpen) {
      return;
    }

    if(location.pathname !== "/account") {
      navigate("/account");
    }

    setAccountPageActiveTab(activeTab);
    setIsAccountMenuOpen(false);
  };

  return (
    <section className={ classnames(st.wrapper, { [st.opend]: isAccountMenuOpen }) }>
      <nav className={ st["nav-wrapper"] }>
        <Scroll>
          <div className={ st.nav }>
            <Button
              className={ classnames(st.button, "c-button-main", { active: accountPageActiveTab === "Main Activity" && location.pathname === "/account" }) }
              style="icon"
              size="small"
              type="button"
              onClick={ () => handleClick("Main Activity") }
            >
              <>
                <Icon
                  name="account-main-activity"
                  size="24"
                />

                <Box
                  component="p"
                  className="c-font-12-16"
                >Main Activity</Box>
              </>
            </Button>

            <Button
              className={ classnames(st.button, "c-button-main", { "c-button-disabled": true }) }
              style="icon"
              size="small"
              type="button"
              disabled={ true }
            >
              <>
                <Icon
                  name="account-marketplace"
                  size="24"
                />

                <Box
                  component="p"
                  className="c-font-12-16"
                >AlphaStore</Box>
              </>
            </Button>

            <Button
              className={ classnames(st.button, "c-button-main", { active: accountPageActiveTab === "Settings" && location.pathname === "/account" }) }
              style="icon"
              size="small"
              type="button"
              onClick={ () => handleClick("Settings") }
            >
              <>
                <Icon
                  name="account-settings"
                  size="24"
                />

                <Box
                  component="p"
                  className="c-font-12-16"
                >Settings</Box>
              </>
            </Button>

            <Button
              className={ classnames(st.button, "c-button-main") }
              style="icon"
              size="small"
              type="button"
              target="_blank"
              href="mailto:support@alphaguilty.io"
            >
              <>
                <Icon
                  name="loyalty-email"
                  size="24"
                />

                <Box
                  component="p"
                  className="c-font-12-16"
                >Contact Support</Box>
              </>
            </Button>

            <Button
              className={ classnames(st.button, "c-button-main") }
              style="icon"
              size="small"
              type="button"
              onClick={ () => {
                if(!disconnectAccount || !setIsAccountMenuOpen) {
                  return;
                }

                disconnectAccount();
                setIsAccountMenuOpen(false);
              } }
            >
              <>
                <Icon
                  name="account-logout"
                  size="24"
                />

                <Box
                  component="p"
                  className="c-font-12-16"
                >Log Out</Box>
              </>
            </Button>
          </div>
        </Scroll>
      </nav>

      <footer className={ st.footer }>
        <Button
          className={ st.btn }
          style="colorfull"
          type="button"
          onClick={ () => {
            if(setIsInviteReferralsPopupOpen) {
              setIsInviteReferralsPopupOpen(true);
            }
          } }
        >
          <div>
            <Icon
              style={ { transform: "rotate(45deg)" } }
              name="menu-close"
              size="20"
            />

            <Box
              component="p"
              ml={ 1.5 }
            >Add new referrals</Box>
          </div>
        </Button>

        <Box mb={ 2 }>
          <Wallet />
        </Box>
      </footer>
    </section>
  );
};
