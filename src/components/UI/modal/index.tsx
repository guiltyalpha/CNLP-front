import * as React from "react";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";

import { Icon } from "../icon";

const BootstrapDialog = styled(Dialog)(() => ({
  "& .MuiPaper-root": {
    margin: "0",
    borderRadius: "0",
    backgroundColor: "transparent",
  },
  "& .MuiDialogContent-root": {
    padding: "16px",
  },
}));

export interface DialogHeader {
  isCloseIcon: boolean
  onClose: () => void
}

const BootstrapDialogTitle = styled((props: DialogHeader) => {
  const { onClose, isCloseIcon, ...other } = props;

  return (
    <>
      { isCloseIcon && (
        <header { ...other }>
          <Icon
            name="menu-close"
            size="28"
            onClick={ onClose }
          />
        </header>
      ) }
    </>
  );
})(() => ({
  position: "relative",
  color: "var(--text-color-2)",

  "& svg": {
    position: "absolute",
    top: "19px",
    right: "19px",
    cursor: "pointer",
  },
}));

type Props = {
  isOpen: boolean
  children: React.ReactNode
  isCloseIcon: boolean
  handleClose: () => void
}

export const Modal = ({
  isOpen,
  children,
  isCloseIcon,
  handleClose
}: Props) => {
  return (
    <BootstrapDialog
      onClose={ handleClose }
      open={ isOpen }
      onClick={ () => {
        if(!isCloseIcon) {
          handleClose();
        }
      } }
    >
      <BootstrapDialogTitle onClose={ handleClose } isCloseIcon={ isCloseIcon }/>

      <DialogContent onClick={ (e) => ( e.stopPropagation() ) }>
        { children }
      </DialogContent>
    </BootstrapDialog>
  );
};

Modal.defaultProps = {
  isCloseIcon: true,
} as Partial<Props>;
