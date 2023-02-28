import { FC, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Trans } from "@lingui/macro";
import { useDisconnect, useAccount } from "wagmi";
import { isMobile } from "react-device-detect";

import { amplitude } from "@analytics";
import { HelperService, pageName } from "@services";
import { Image, Icon, Button } from "@components";
import { AppContext, AnalyticsContext } from "@context";

interface AccountProps {
  redirectUrl?: string;
}

import st from "./account.module.css";

export const Account: FC<AccountProps> = ({ redirectUrl = "" }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { address, connector } = useAccount();
  const { disconnectAsync } = useDisconnect();

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const connectWallet = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const setIsMenuOpen = useContextSelector(
    AppContext,
    state => state.setIsMenuOpen,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const setLoginPrevLocation = useContextSelector(
    AppContext,
    state => state.setLoginPrevLocation,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const handleConnect = async () => {
    if (!connectWallet || !sendAnalyticsData) {
      return;
    }

    if (isWalletConnected && location.pathname !== "/account") {
      navigate("/account");

      return;
    }

    if (isWalletConnected && location.pathname === "/account") {
      return;
    }

    if (address) {
      await disconnectAsync();
    }

    if (isMobile) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect click - Init",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect click - Init",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });

      connectWallet(null, "WalletConnect");

      return;
    }

    if (setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: null });
    }
  };

  const shortAddress = useMemo(() => {
    if (accountInfo?.wallet) {
      return HelperService.getShortAddress(
        accountInfo.wallet,
        4,
      ).toLocaleLowerCase();
    }

    return "";
  }, [accountInfo]);

  const avatar: string = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.currentLevel?.avatar) {
      return `${process.env.REACT_APP_S3_BUCKET}/${accountInfo.referralInfo.alphaGultyIncome.currentLevel.avatar}`;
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
        <div className={classnames(st.buttons)}>
          <Button
            className={classnames(
              st.button,
              st["button-left"],
              "c-font-16-20 c-font-color",
            )}
            style="ghost"
            size="small"
            type="button"
            onClick={handleConnect}
          >
            {isWalletConnected && accountInfo?.wallet ? (
              shortAddress
            ) : (
              <Trans>Connect wallet</Trans>
            )}
          </Button>

          <div className={st.decor}></div>

          <NavLink
            onClick={handleClick}
            to="/account"
            className={classnames(
              st.button,
              st["button-right"],
              st["button-connected"],
              "c-font-16-20 c-font-color",
            )}
          >
            <Box
              className={classnames({
                [st.image]: avatar !== "",
                [st.svg]: avatar === "",
              })}
            >
              {avatar !== "" ? (
                <Image src={avatar} alt={accountInfo.username} size="10" />
              ) : (
                <Icon name="account-user" size="24" />
              )}
            </Box>
          </NavLink>
        </div>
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

              if (setLoginPrevLocation && redirectUrl !== "") {
                setLoginPrevLocation(redirectUrl);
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
