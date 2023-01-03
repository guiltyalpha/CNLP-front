import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import { Icon } from "@components";
import { AppContext } from "@context";

import st from "./wallet.module.css";


export const Wallet = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  return (
    <section className={ classnames(st.content, { [st.connect]: !accountInfo?.wallet }) }>
      { accountInfo?.wallet ? (
        <>
          <div className={ st.info }>
            <Box className={ st.icon }>
              <Icon
                name="metamask-logo"
                size="32"
              />
            </Box>

            <p className={ classnames(st.text, "c-font-20-24 c-font-color") }>0x12...7890</p>

            <button className={ st["info-btn"] }>
              <Icon
                name="account-copy"
                size="24"
              />
            </button>
          </div>

          <button className={ st.button }>
            <Icon
              name="account-disconnect-wallet"
              size="24"
            />

            <Box
              className="c-font-16-22 c-fw-500"
              component="span"
              mt={ .5 }
              ml={ 1.25 }
            >Disconnect Wallet</Box>
          </button>
        </>
      ) : (
        <button className={ classnames(st.button, { [st.connect]: !accountInfo?.wallet } ) }>
          <Icon
            name="wallet"
            size="24"
          />

          <Box
            className="c-font-16-22 c-fw-500"
            component="span"
            mt={ .5 }
            ml={ 1.25 }
          >Connect Wallet</Box>
        </button>
      ) }
    </section>
  );
};
