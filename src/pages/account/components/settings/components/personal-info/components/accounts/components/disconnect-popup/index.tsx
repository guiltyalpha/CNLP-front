import { useMemo, useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button } from "@components";
import { TSocialAuthType, IAccount } from "@models";

import st from "./disconnect-popup.module.css";

type Props = {
  isPopupOpen: boolean;
  accountInfo: IAccount | undefined;
  removeType: TSocialAuthType | "";
  setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleRemove: (type: TSocialAuthType) => Promise<void>;
  setRemoveType: React.Dispatch<React.SetStateAction<"" | TSocialAuthType>>;
};

export const DisconnectPopup = ({
  isPopupOpen,
  accountInfo,
  removeType,
  setIsPopupOpen,
  handleRemove,
  setRemoveType,
}: Props) => {
  const username = useMemo(() => {
    return (accountInfo?.connectedAccounts as any)[removeType];
  }, [accountInfo, removeType]);

  return (
    <>
      {isPopupOpen && (
        <Modal
          isOpen={true}
          handleClose={() => {
            setRemoveType("");
            setIsPopupOpen(false);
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
                <Trans>Disconnect account</Trans>
              </Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={() => {
                  setRemoveType("");
                  setIsPopupOpen(false);
                }}
              >
                <Icon name="menu-close" size="24" />
              </Button>
            </header>

            <div className={st.content}>
              <Box
                className={classnames(st.soc, st[`button-${removeType}`])}
                mb={3}
              >
                <Icon name={removeType} size="24" />

                <Box
                  className="c-font-16-22 c-fw-500 c-font-color"
                  component="p"
                  ml={1.25}
                >
                  {username}
                </Box>
              </Box>

              <Box className="c-font-16-22 c-font-color" component="p" mb={3}>
                <Trans>
                  Are you sure? If you'll disconnect an account, all progress in
                  the ongoing tasks will be deleted.
                </Trans>
              </Box>

              <footer className={st.footer}>
                <Button
                  className={st.butt}
                  style="colorfull-error"
                  size="medium"
                  type="button"
                  onClick={() => {
                    setRemoveType("");
                    setIsPopupOpen(false);

                    if (
                      removeType === "discord" ||
                      removeType === "telegram" ||
                      removeType === "twitter"
                    ) {
                      handleRemove(removeType);
                    }
                  }}
                >
                  <Box className="c-font-16-20 c-fw-500" component="p">
                    <Trans>Disconnect</Trans>
                  </Box>
                </Button>

                <Button
                  className={st.butt}
                  style="colorfull"
                  size="medium"
                  type="button"
                  onClick={() => {
                    setRemoveType("");
                    setIsPopupOpen(false);
                  }}
                >
                  <Box className="c-font-16-20 c-fw-500 c-font-color">
                    <Trans>Cancel</Trans>
                  </Box>
                </Button>
              </footer>
            </div>
          </section>
        </Modal>
      )}
    </>
  );
};
