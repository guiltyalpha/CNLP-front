import { useMemo } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";

import { Button } from "@components";
import { AppContext } from "@context";

import st from "./login-info.module.css";

export const LoginInfo = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setIsInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsInviteReferralsPopupOpen,
  );

  const referralTotal = useMemo(() => {
    if (
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal &&
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal > 0
    ) {
      return accountInfo.referralInfo.monthlyReferralVolume.referralTotal;
    }

    return 0;
  }, [accountInfo]);

  return (
    <div className={classnames(st.wrapper, { [st.active]: referralTotal > 0 })}>
      {referralTotal > 0 ? (
        <Box
          className={classnames(st.number, "c-font-12-14 c-font-color-3")}
          mb={1.5}
        >
          1
        </Box>
      ) : (
        <div className={st.image}>
          <div className={st.decor} />
        </div>
      )}

      <Box className={st.content}>
        <Box className="c-font-12-16 c-font-color" mb={2}>
          <Trans>Share the referral link. Invite your friends to Sign Up</Trans>
        </Box>

        {!accountInfo?.connected && (
          <Button
            className={st.button}
            style="task"
            size="task"
            type="button"
            href="/login"
            target="_self"
          >
            <Trans>Login</Trans>
          </Button>
        )}

        {accountInfo?.connected && (
          <Button
            className={st.button}
            style="task"
            size="task"
            type="button"
            onClick={() => {
              if (setIsInviteReferralsPopupOpen) {
                setIsInviteReferralsPopupOpen(true);
              }
            }}
          >
            <Trans>Invite Now</Trans>
          </Button>
        )}
      </Box>
    </div>
  );
};
