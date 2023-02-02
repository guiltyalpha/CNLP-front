import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button } from "@components";

import st from "./delete-popup.module.css";

type Props = {
  isPopupOpen: boolean;
  setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleDelete: () => void;
  handleCancelDelete: () => void;
};

export const DeletePopup = ({
  isPopupOpen,
  setIsPopupOpen,
  handleDelete,
  handleCancelDelete,
}: Props) => {
  return (
    <>
      {isPopupOpen && (
        <Modal
          isOpen={true}
          handleClose={() => {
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
                <Trans>Delete account</Trans>
              </Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={() => {
                  setIsPopupOpen(false);
                }}
              >
                <Icon name="menu-close" size="24" />
              </Button>
            </header>

            <div className={st.content}>
              <Box className={classnames(st.soc)} mb={3}>
                <Icon name="loyalty-delete-user" size="40" />

                <div className={st.decor} />
              </Box>

              <Box className="c-font-16-22 c-font-color" component="p" mb={3}>
                <Trans>
                  Are you sure you want to delete your account? All your data
                  and achievements will be lost!
                </Trans>
              </Box>

              <footer className={st.footer}>
                <Button
                  className={st.butt}
                  style="colorfull-error"
                  size="medium"
                  type="button"
                  onClick={() => {
                    setIsPopupOpen(false);

                    handleDelete();
                  }}
                >
                  <Box className="c-font-16-20 c-fw-500" component="p">
                    <Trans>Delete</Trans>
                  </Box>
                </Button>

                <Button
                  className={st.butt}
                  style="colorfull"
                  size="medium"
                  type="button"
                  onClick={() => {
                    setIsPopupOpen(false);
                    handleCancelDelete();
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
