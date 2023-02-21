import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";

import { Button, Icon, Image, LanguagesSelector } from "@components";
import { AppContext } from "@context";
import { Account } from "@components";

import st from "./header.module.css";

export const Header = () => {
  const location = useLocation();

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isMenuOpen = useContextSelector(AppContext, state => state.isMenuOpen);
  const isAccountMenuOpen = useContextSelector(
    AppContext,
    state => state.isAccountMenuOpen,
  );
  const setIsMenuOpen = useContextSelector(
    AppContext,
    state => state.setIsMenuOpen,
  );
  const setIsAccountMenuOpen = useContextSelector(
    AppContext,
    state => state.setIsAccountMenuOpen,
  );

  const avatar: string = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.currentLevel?.avatar) {
      return `${process.env.REACT_APP_S3_BUCKET}/${accountInfo.referralInfo.alphaGultyIncome.currentLevel.avatar}`;
    }

    return "";
  }, [accountInfo]);

  return (
    <header className={st.header}>
      {accountInfo?.connected && (
        <Box className={st["account-wrapper"]}>
          <Button
            className={classnames(st.account, {
              [st.image]: avatar !== "",
              [st.svg]: avatar === "",
            })}
            style="icon"
            size="small"
            onClick={() => {
              if (!setIsAccountMenuOpen || !setIsMenuOpen) {
                return;
              }

              setIsMenuOpen(false);
              setIsAccountMenuOpen(!isAccountMenuOpen);
            }}
          >
            {avatar !== "" ? (
              <Image src={avatar} alt={accountInfo.username} size="10" />
            ) : (
              <Icon name="account-user" size="24" />
            )}
          </Button>
        </Box>
      )}

      <Link
        className={classnames(st.logo, { [st.acc]: accountInfo?.connected })}
        to="/"
        onClick={() => {
          if (location.pathname === "/") {
            window.location.reload();
          }
        }}
      >
        <Icon name="logo" height="32" width="187" />
      </Link>

      {/* <Box
        className={st.wallet}
        sx={{ ml: "auto", mr: "12px", alignSelf: "flex-start" }}
      >
        <LanguagesSelector />
      </Box> */}

      {!location.pathname.includes("whitelisting") && (
        <Button
          className={st.menu}
          style="icon"
          size="small"
          onClick={() => {
            if (!setIsMenuOpen || !setIsAccountMenuOpen) {
              return;
            }

            if (isMenuOpen || isAccountMenuOpen) {
              setIsMenuOpen(false);
              setIsAccountMenuOpen(false);
            }

            if (!isMenuOpen && !isAccountMenuOpen) {
              setIsMenuOpen(true);
            }
          }}
        >
          <Icon
            name={isMenuOpen || isAccountMenuOpen ? "menu-close" : "menu-open"}
            height="24"
            width="24"
          />
        </Button>
      )}

      <>
        <Box className={st.wallet} sx={{ ml: "auto" }}>
          <Button
            style="checked"
            size="small"
            target="_self"
            href="/quest?page=1&trending=trending&status=active"
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Icon name="menu-loyalty" width="18" height="18" />

              <Box component="span" sx={{ ml: 1 }}>
                AlphaQuest
              </Box>
            </Box>
          </Button>
        </Box>

        <Box className={st.wallet} sx={{ ml: 1.5 }}>
          <Account />
        </Box>
      </>
    </header>
  );
};
