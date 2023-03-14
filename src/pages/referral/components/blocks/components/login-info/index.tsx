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

  return (
    <div className={st.wrapper}>
      <div className={st.image}>
        <div className={st.decor} />
      </div>

      <Box className={st.content} mt="auto">
        <Box className="c-font-20-24 c-font-grad" mb={2}>
          <Trans>
              If you invite 20 friends, YOUR REFERRAL INCOME WILL BE 120AQ ($120*)
          </Trans>
        </Box>

        <div>
            <div className={st.buttons}>
                {!accountInfo?.connected && (
                    <>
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

                        <Button
                            className={st.button}
                            style="task"
                            size="task"
                            type="button"
                            href="/sign-up"
                            target="_self"
                        >
                            <Trans>Create account</Trans>
                        </Button>
                    </>
                )}

                {accountInfo?.connected && (
                    <Button
                        className={classnames(st.button, st.max)}
                        style="task"
                        size="task"
                        type="button"
                        onClick={() => {
                            if (setIsInviteReferralsPopupOpen) {
                                setIsInviteReferralsPopupOpen(true);
                            }
                        }}
                    >
                        <Trans>Invite New Referrals</Trans>
                    </Button>
                )}
            </div>
            <Box mt={1} className={'c-font-12-12 c-font-color-2'}>
                <Trans>The value is only estimation of possible referral income, it can vary</Trans>
            </Box>
        </div>

      </Box>
    </div>
  );
};
