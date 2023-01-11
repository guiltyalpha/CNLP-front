import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import {
  Scroll,
  Account,
  Button,
  Icon,
} from "@components";
import { AppContext } from "@context";

import { Wallet } from "./components/wallet";

import st from "./account-sidebar.module.css";

export const AccountSidebar = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const isAccountMenuOpen = useContextSelector(AppContext, state => state.isAccountMenuOpen);
  const accountPageActiveTab = useContextSelector(AppContext, state => state.accountPageActiveTab);
  const setAccountPageActiveTab = useContextSelector(AppContext, state => state.setAccountPageActiveTab);

  const disconnectAccount = useContextSelector(AppContext, state => state.disconnectAccount);
  const setIsInviteReferralsPopupOpen = useContextSelector(AppContext, state => state.setIsInviteReferralsPopupOpen);

  return (
    <section className={ classnames(st.wrapper, { [st.opend]: isAccountMenuOpen }) }>
      <nav className={ st["nav-wrapper"] }>
        <Scroll>
          <div className={ st.nav }>

            <Button
              className={ classnames(st.button, "c-button-main", { active: accountPageActiveTab === "Main Activity" }) }
              style="icon"
              size="small"
              type="button"
              onClick={ () => {
                if(setAccountPageActiveTab) {
                  setAccountPageActiveTab("Main Activity");
                }
              } }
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
              className={ classnames(st.button, "c-button-main") }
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
              className={ classnames(st.button, "c-button-main", { active: accountPageActiveTab === "Settings" }) }
              style="icon"
              size="small"
              type="button"
              onClick={ () => {
                if(setAccountPageActiveTab) {
                  setAccountPageActiveTab("Settings");
                }
              } }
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
              onClick={ disconnectAccount }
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
          </div>
        </Scroll>
      </nav>

      <footer className={ st.footer }>
        { !accountInfo?.connected && (
          <Box
            className={ st.account }
            mx={ 2 } mb={ 2 }
          >
            <Account />
          </Box>
        ) }
      </footer>
    </section>
  );
};
