import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import { Button, Icon } from "@components";
import { AppContext } from "@context";

import { User } from "./components/user";
import { Wallet } from "./components/wallet";

import st from "./account.module.css";

type Props = {
  activeState: "Main Activity" | "Settings"
  setActiveState: React.Dispatch<React.SetStateAction<"Main Activity" | "Settings">>
}

export const AccountBar = ({
  activeState,
  setActiveState,
}: Props) => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const disconnectAccount = useContextSelector(AppContext, state => state.disconnectAccount);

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
          <button
            className={ classnames(st.button, { [st.active]: activeState === "Main Activity" }) }
            onClick={ () => setActiveState("Main Activity") }
          >
            <Icon
              name="account-info"
              size="24"
            />

            <Box
              component="p"
              className="c-font-12-16"
              mt={ .75 }
            >Main Activity</Box>
          </button>

          <button className={ st.button }>
            <Icon
              name="account-marketplace"
              size="24"
            />

            <Box
              component="p"
              className="c-font-12-16"
              mt={ .75 }
            >AlphaStore</Box>
          </button>

          <button
            className={ classnames(st.button, { [st.active]: activeState === "Settings" }) }
            onClick={ () => setActiveState("Settings") }
          >
            <Icon
              name="account-settings"
              size="24"
            />

            <Box
              component="p"
              className="c-font-12-16"
              mt={ .75 }
            >Settings</Box>
          </button>

          <button
            className={ st.button }
            onClick={ disconnectAccount }
          >
            <Icon
              name="account-logout"
              size="24"
            />

            <Box
              component="p"
              className="c-font-12-16"
              mt={ .75 }
            >Log Out</Box>
          </button>
        </Box>

        <footer className={ st.footer }>
          <Icon
            name="loyalty-email"
            size="18"
          />

          <Button
            className={ st["footer-button"] }
            style="link"
          >
            Contact Support
          </Button>
        </footer>
      </Box>

      <Button
        className={ st.btn }
        style="colorfull"
        type="button"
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
