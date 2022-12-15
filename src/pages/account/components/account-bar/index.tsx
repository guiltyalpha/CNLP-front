import { Box } from "@mui/system";
import classnames from "classnames";

import { Button, Icon } from "@components";

import { User } from "./components/user";
import { Wallet } from "./components/wallet";

import st from "./account.module.css";

type Props = {
  activeState: string
  setActiveState: React.Dispatch<React.SetStateAction<string>>
}

export const AccountBar = ({
  activeState,
  setActiveState,
}: Props) => {
  return (
    <section className={ st.wrapper }>
      <Box mb={ 2 }>
        <User
          name="Velvetfrog_99"
          lvl="Shiller, 6 level"
          image=""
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

        <button className={ classnames(st.button, { [st.active]: activeState === "AlphaStore" }) }>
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

        <button className={ classnames(st.button, { [st.active]: activeState === "Settings" }) }>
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

        <button className={ classnames(st.button, { [st.active]: activeState === "Log Out" }) }>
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
          name="account-headset"
          size="24"
        />

        <Button
          className={ st["footer-button"] }
          style="link"
        >
          Contact Support
        </Button>
      </footer>
    </section>
  );
};
