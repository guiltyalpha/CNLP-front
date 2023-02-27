import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { Icon, Modal, Button } from "@components";
import { AppContext } from "@context";

import st from "./referral-popup-result.module.css";
import { Trans } from "@lingui/macro";

export const ReferralPopupResult = () => {
  const isReferralPopupResultOpen = useContextSelector(
    AppContext,
    state => state.isReferralPopupResultOpen,
  );
  const setIsReferralPopupResultOpen = useContextSelector(
    AppContext,
    state => state.setIsReferralPopupResultOpen,
  );

  return (
    <>
      {isReferralPopupResultOpen && (
        <Modal
          isOpen={true}
          handleClose={() => {
            if (setIsReferralPopupResultOpen) {
              setIsReferralPopupResultOpen(null);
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
                {isReferralPopupResultOpen.type === "success"
                  ? "Start earning"
                  : "Referral invite error"}
              </Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={() => {
                  if (setIsReferralPopupResultOpen) {
                    setIsReferralPopupResultOpen(null);
                  }
                }}
              >
                <Icon name="menu-close" size="24" />
              </Button>
            </header>

            <div className={st.content}>
              <Box className="c-font-16-22 c-font-color" component="p" mb={3}>
                {isReferralPopupResultOpen.type === "success" ? (
                  <Trans>
                    Congratulations, you have successfully joined the referral
                    program
                  </Trans>
                ) : (
                  <Trans>
                    Your attempt to join the referral program is unsuccessful.
                    Try to start your own program and invite friends.
                  </Trans>
                )}
              </Box>

              <footer className={st.footer}>
                <Button
                  className="c-font-color"
                  style="colorfull"
                  type="button"
                  onClick={() => {
                    if (setIsReferralPopupResultOpen) {
                      setIsReferralPopupResultOpen(null);
                    }
                  }}
                >
                  <div>OK</div>
                </Button>
              </footer>
            </div>
          </section>
        </Modal>
      )}
    </>
  );
};
