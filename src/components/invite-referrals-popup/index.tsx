import { useMemo } from "react";
import { useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button } from "@components";
import { AppContext } from "@context";

import st from "./invite-referrals-popup.module.css";

export const InviteReferralsPopup = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.isInviteReferralsPopupOpen,
  );
  const setIsInviteReferralsPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsInviteReferralsPopupOpen,
  );

  const [isLinkCopied, setIsLinkCopied] = useState<boolean>(false);
  const [isCodeCopied, setIsCodeCopied] = useState<boolean>(false);

  const referralCode: string | null = useMemo(() => {
    if (accountInfo?.referralInfo?.code) {
      return accountInfo?.referralInfo?.code;
    }

    return null;
  }, [accountInfo]);

  const referralLink = useMemo(() => {
    return `${window.location.origin}/referral-invite?code=${referralCode}`;
  }, [referralCode]);

  const handleCopy = (type: "link" | "code") => {
    if (!referralCode) {
      return;
    }

    if (type === "link") {
      navigator.clipboard.writeText(referralLink);
      setIsLinkCopied(true);

      setTimeout(() => {
        setIsLinkCopied(false);
      }, 1500);

      return;
    }

    setIsCodeCopied(true);
    navigator.clipboard.writeText(referralCode);

    setTimeout(() => {
      setIsCodeCopied(false);
    }, 1500);
  };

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

              <footer className={st.footer}>
                <Box className={st["item-wrapper"]}>
                  <p className="c-font-12-16 c-font-color-5">Invite Link</p>

                  <div className={st["item-value"]}>
                    <Box className="c-font-14-20 c-font-color" mr={1}>
                      {referralLink}
                    </Box>

                    <Box ml="auto">
                      <Button
                        className="c-font-color"
                        style="icon"
                        type="button"
                        onClick={() => {
                          handleCopy("link");
                        }}
                      >
                        <Icon
                          style={{
                            color: !isLinkCopied ? "#fafafa" : "#87f696",
                          }}
                          name={!isLinkCopied ? "account-copy" : "check-mark"}
                          size="24"
                        />
                      </Button>
                    </Box>
                  </div>
                </Box>

                <Box className={st["item-wrapper"]}>
                  <p className="c-font-12-16 c-font-color-5">Invite Code</p>

                  <div className={st["item-value"]}>
                    <Box className="c-font-14-20 c-font-color" mr={1}>
                      {referralCode}
                    </Box>

                    <Box ml="auto">
                      <Button
                        className="c-font-color"
                        style="icon"
                        type="button"
                        onClick={() => {
                          handleCopy("code");
                        }}
                      >
                        <Icon
                          style={{
                            color: !isCodeCopied ? "#fafafa" : "#87f696",
                          }}
                          name={!isCodeCopied ? "account-copy" : "check-mark"}
                          size="24"
                        />
                      </Button>
                    </Box>
                  </div>
                </Box>
              </footer>
            </div>
          </section>
        </Modal>
      )}
    </>
  );
};
