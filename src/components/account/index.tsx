import { useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useAccount } from "wagmi";
import { useContextSelector } from "use-context-selector";
import { NavLink, useLocation } from "react-router-dom";
import { Trans } from "@lingui/macro";

import { HelperService } from "@services";
import { Image, Icon } from "@components";
import { AppContext } from "@context";

import st from "./account.module.css";

export const Account = () => {
  const location = useLocation();
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setIsMenuOpen = useContextSelector(
    AppContext,
    state => state.setIsMenuOpen,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );

  const shortAddress = useMemo(() => {
    if (accountInfo?.wallet) {
      return HelperService.getShortAddress(
        accountInfo.wallet,
        4,
      ).toLocaleLowerCase();
    }

    return "";
  }, [accountInfo]);

  const handleClick = (e: any) => {
    if (location.pathname === "/account") {
      e.preventDefault();
    }
  };

  return (
    <>
      {accountInfo?.connected ? (
        <NavLink
          onClick={handleClick}
          to="/account"
          className={linkData =>
            classnames(st.button, st["button-connected"], {
              [st.active]: linkData.isActive,
            })
          }
        >
          <Box className="c-font-16-20 c-font-color" mr={1.5}>
            {isWalletConnected && accountInfo?.wallet
              ? shortAddress
              : "Connect wallet"}
          </Box>

          <div className={st.decor}></div>

          <Box
            className={classnames({
              [st.image]: accountInfo.image,
              [st.svg]: !accountInfo.image,
            })}
            ml={1.5}
          >
            {accountInfo.image ? (
              <Image
                src={accountInfo.image}
                alt={accountInfo.username}
                size="10"
              />
            ) : (
              <Icon name="account-user" size="24" />
            )}
          </Box>
        </NavLink>
      ) : (
        <div
          className={classnames(st.buttons, {
            [st.active]:
              location.pathname === "/login" ||
              location.pathname === "/sign-up",
          })}
        >
          <NavLink
            to="/login"
            className={linkData =>
              classnames(
                st.button,
                st["button-left"],
                { [st.active]: linkData.isActive },
                "c-font-16-20 c-font-color",
              )
            }
            onClick={() => {
              if (setIsMenuOpen) {
                setIsMenuOpen(false);
              }
            }}
          >
            <Trans>Login</Trans>
          </NavLink>

          <div className={st.decor}></div>

          <NavLink
            to="/sign-up"
            className={linkData =>
              classnames(
                st.button,
                st["button-right"],
                { [st.active]: linkData.isActive },
                "c-font-16-20 c-font-color",
              )
            }
            onClick={() => {
              if (setIsMenuOpen) {
                setIsMenuOpen(false);
              }
            }}
          >
            <Trans>Sign Up</Trans>
          </NavLink>
        </div>
      )}
    </>
  );
};
