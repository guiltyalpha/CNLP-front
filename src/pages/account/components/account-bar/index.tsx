import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import { Button, Icon } from "@components";
import { AppContext } from "@context";

import { User } from "./components/user";
import { Wallet } from "./components/wallet";

import st from "./account.module.css";

export const AccountBar = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const disconnectAccount = useContextSelector(AppContext, state => state.disconnectAccount);
  const setIsInviteReferralsPopupOpen = useContextSelector(AppContext, state => state.setIsInviteReferralsPopupOpen);
  const accountPageActiveTab = useContextSelector(AppContext, state => state.accountPageActiveTab);
  const setAccountPageActiveTab = useContextSelector(AppContext, state => state.setAccountPageActiveTab);

  return (
    <>
      <Box
        className={ st.wrapper }
        mb={ 1.5 }
      >
        <Box mb={ 2 }>
          <User
            name={ accountInfo?.username }
            lvl="Shiller, 6 level"
            image={ accountInfo?.image }
          />
        </Box>

        <Box mb={ 2 }>
          <Wallet />
        </Box>

        <Box
          className={ st.buttons }
          mb={ 2 }
        >
          <Button
            className={ classnames(st.button, { [st.active]: accountPageActiveTab === "Main Activity" }) }
            style="task"
            size="medium"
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
                mt={ .75 }
              >Main Activity</Box>
            </>
          </Button>

          <Button
            className={ st.button }
            style="task"
            size="medium"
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
                mt={ .75 }
              >AlphaStore</Box>
            </>
          </Button>

          <Button
            className={ classnames(st.button, { [st.active]: accountPageActiveTab === "Settings" }) }
            style="task"
            size="medium"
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
                mt={ .75 }
              >Settings</Box>
            </>
          </Button>

          <Button
            className={ st.button }
            style="task"
            size="medium"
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
                mt={ .75 }
              >Log Out</Box>
            </>
          </Button>
        </Box>

        <footer className={ st.footer }>
          <Icon
            name="loyalty-email"
            size="18"
          />

          <Button
            className={ st["footer-button"] }
            style="link"
            disabled={ true }
          >
            Contact Support
          </Button>
        </footer>
      </Box>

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
    </>
  );
};
