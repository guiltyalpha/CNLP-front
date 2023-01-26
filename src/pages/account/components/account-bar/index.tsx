import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Button, Icon, WalletButton } from "@components";
import { AppContext } from "@context";
import { ILevel } from "@models";

import { User } from "./components/user";

import st from "./account.module.css";

export const AccountBar = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const disconnectAccount = useContextSelector(
    AppContext,
    state => state.disconnectAccount,
  );
  const setIsInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsInviteReferralsPopupOpen,
  );
  const accountPageActiveTab = useContextSelector(
    AppContext,
    state => state.accountPageActiveTab,
  );
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );

  const currentLevel: ILevel | null = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.currentLevel) {
      return accountInfo.referralInfo.alphaGultyIncome.currentLevel;
    }

    return null;
  }, [accountInfo]);

  const avatar: string = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.currentLevel?.avatar) {
      return `${process.env.REACT_APP_S3_BUCKET}/${accountInfo.referralInfo.alphaGultyIncome.currentLevel.avatar}`;
    }

    return "";
  }, [accountInfo]);

  return (
    <>
      <Box className={st.wrapper} mb={1.5}>
        <Box mb={2}>
          <User
            name={accountInfo?.username}
            lvl={
              currentLevel
                ? `${currentLevel.name}, ${currentLevel.number} level`
                : ""
            }
            image={avatar}
          />
        </Box>

        <Box mb={2}>
          <WalletButton />
        </Box>

        <Box className={st.buttons} mb={2}>
          <Button
            className={classnames(st.button, {
              [st.active]: accountPageActiveTab === "Main Activity",
            })}
            style="task"
            size="medium"
            type="button"
            onClick={() => {
              if (setAccountPageActiveTab) {
                setAccountPageActiveTab("Main Activity");
              }
            }}
          >
            <>
              <Icon name="account-main-activity" size="24" />

              <Box component="p" className="c-font-12-16" mt={0.75}>
                <Trans>Main Activity</Trans>
              </Box>
            </>
          </Button>

          <Button
            className={st.button}
            style="task"
            size="medium"
            type="button"
            disabled={true}
          >
            <>
              <Icon name="account-marketplace" size="24" />

              <Box component="p" className="c-font-12-16" mt={0.75}>
                AlphaStore
              </Box>
            </>
          </Button>

          <Button
            className={classnames(st.button, {
              [st.active]: accountPageActiveTab === "Settings",
            })}
            style="task"
            size="medium"
            type="button"
            onClick={() => {
              if (setAccountPageActiveTab) {
                setAccountPageActiveTab("Settings");
              }
            }}
          >
            <>
              <Icon name="account-settings" size="24" />

              <Box component="p" className="c-font-12-16" mt={0.75}>
                <Trans>Settings</Trans>
              </Box>
            </>
          </Button>

          <Button
            className={st.button}
            style="task"
            size="medium"
            type="button"
            onClick={disconnectAccount}
          >
            <>
              <Icon name="account-logout" size="24" />

              <Box component="p" className="c-font-12-16" mt={0.75}>
                <Trans>Log Out</Trans>
              </Box>
            </>
          </Button>
        </Box>

        <footer className={st.footer}>
          <Icon name="loyalty-email" size="18" />

          <Button
            className={st["footer-button"]}
            style="link"
            type="button"
            target="_blank"
            href="mailto:support@alphaguilty.io"
          >
            <Trans>Contact Support</Trans>
          </Button>
        </footer>
      </Box>

      <Button
        className={st.btn}
        style="colorfull"
        type="button"
        onClick={() => {
          if (setIsInviteReferralsPopupOpen) {
            setIsInviteReferralsPopupOpen(true);
          }
        }}
      >
        <div>
          <Icon
            style={{ transform: "rotate(45deg)" }}
            name="menu-close"
            size="20"
          />

          <Box component="p" ml={1.5}>
            <Trans>Add new referrals</Trans>
          </Box>
        </div>
      </Button>
    </>
  );
};
