import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import { Icon, Button, InviteRefForm, ShareViaSocials } from "@components";
import { ELinks } from "@models";
import { AppContext } from "@context";

import st from "./sticky-bar.module.css";

export const StickyBar = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setIsInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsInviteReferralsPopupOpen,
  );

  return (
    <div
      className={classnames(st.wrapper, {
        [st.active]: accountInfo?.connected,
      })}
    >
      <div className={st.content}>
        <Box
          component="p"
          className={classnames(
            st.title,
            "c-font-20-24 c-sm-font-32-36 c-font-grad",
          )}
        >
          <Trans>INVITE FRIENDS & EARN TOKENS</Trans>
        </Box>

        <Box
          component="p"
          className={classnames(
            st.text,
            st["mobile-text"],
            "c-font-14-20 c-font-color",
          )}
        >
          <Box component="span" mr={0.5}>
            <Trans>
              Get up to 25% of your friends profits by building your referral
              empire
            </Trans>
          </Box>

          <Button
            className={st.link}
            style="link"
            size="task"
            type="button"
            href={ELinks.faq}
            target="_blank"
          >
            <>
              <Box component="span" mr={0.5}>
                <Trans>Learn How</Trans>
              </Box>

              <Icon
                style={{ transform: "rotate(90deg)" }}
                size="14"
                name="arrow-straight"
              />
            </>
          </Button>
        </Box>

        {accountInfo?.connected && (
          <Box className={st.button}>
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
          </Box>
        )}

        {accountInfo?.connected && (
          <Box className={st["form-group"]}>
            <InviteRefForm className={st.form} />
          </Box>
        )}
        {accountInfo?.connected && (
          <Box className={st.share}>
            <ShareViaSocials />
          </Box>
        )}
      </div>

      {!accountInfo?.connected && (
        <div className={st.image}>
          <div className={st.decor} />
        </div>
      )}
    </div>
  );
};
