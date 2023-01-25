import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button, InviteRefForm } from "@components";
import { AppContext } from "@context";

import st from "./invite-referrals-popup.module.css";

export const InviteReferralsPopup = () => {
  const isInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.isInviteReferralsPopupOpen,
  );
  const setIsInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsInviteReferralsPopupOpen,
  );

  return (
    <>
      {isInviteReferralsPopupOpen && (
        <Modal
          isOpen={true}
          handleClose={() => {
            if (setIsInviteReferralsPopupOpen) {
              setIsInviteReferralsPopupOpen(false);
            }
          }}
        >
          <section className={st.wrapper}>
            <header className={st.header}>
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>Invite Referrals</Trans>
              </Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={() => {
                  if (setIsInviteReferralsPopupOpen) {
                    setIsInviteReferralsPopupOpen(false);
                  }
                }}
              >
                <Icon name="menu-close" size="24" />
              </Button>
            </header>

            <div className={st.content}>
              <Box className="c-font-16-22 c-font-color" component="p" mb={3}>
                <Trans>
                  To invite new AlphaGuilty users and increase your referral
                  income, share this information.
                </Trans>
              </Box>

              <InviteRefForm />
            </div>
          </section>
        </Modal>
      )}
    </>
  );
};
