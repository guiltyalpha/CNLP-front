import classnames from "classnames";
import { Box } from "@mui/material";

import { Icon, Modal, Button } from "@components";

import st from "./delete-popup.module.css";

type Props = {
  isPopupOpen: boolean
  setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>
  handleDelete: () => void
}

export const DeletePopup = ({
  isPopupOpen,
  setIsPopupOpen,
  handleDelete,
}: Props) => {
  return (
    <>
      { isPopupOpen && (
        <Modal
          isOpen={ true }
          handleClose={ () => {
            setIsPopupOpen(false);
          } }
        >
          <section className={ st.wrapper }>
            <header className={ st.header }>
              <Box
                className={ classnames(st.title, "c-font-24-26 c-fw-500 c-font-color") }
                component="p"
              >Delete account</Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={ () => {
                  setIsPopupOpen(false);
                } }
              >
                <Icon
                  name="menu-close"
                  size="24"
                />
              </Button>
            </header>

            <div className={ st.content }>
              <Box
                className={ classnames(st.soc) }
                mb={ 3 }
              >
                <Icon
                  name="loyalty-delete-user"
                  size="40"
                />

                <div className={ st.decor } />
              </Box>

              <Box
                className="c-font-16-22 c-font-color"
                component="p"
                mb={ 3 }
              >Are you sure you want to delete your account? All your data and achievements will be lost!</Box>

              <footer className={ st.footer }>
                <Button
                  className={ classnames(st.butt, "c-font-color") }
                  style="colorfull-error"
                  size="medium"
                  type="button"
                  onClick={ () => {
                    setIsPopupOpen(false);

                    handleDelete();
                  } }
                >
                  <Box
                    className="c-font-16-20 c-fw-500 c-font-color"
                    component="p"
                  >Delete</Box>
                </Button>

                <Button
                  className={ classnames(st.butt, "c-font-color") }
                  style="colorfull"
                  size="medium"
                  type="button"
                  onClick={ () => {
                    setIsPopupOpen(false);
                  } }
                >
                  <Box className="c-font-16-20 c-fw-500 c-font-color">Cancel</Box>
                </Button>
              </footer>
            </div>
          </section>
        </Modal>
      ) }
    </>
  );
};
