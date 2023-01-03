import * as React from "react";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";

const BootstrapDialog = styled(Dialog)(() => ({
  "& .MuiPaper-root": {
    margin: "0",
    borderRadius: "0",
    backgroundColor: "transparent",
  },
  "& .MuiDialogContent-root": {
    padding: "0px",
  },
}));

export interface DialogHeader {
  onClose: () => void
}

type Props = {
  isOpen: boolean
  children: React.ReactNode
  isCloseIcon: boolean
  handleClose: () => void
}

export const Modal = ({
  isOpen,
  children,
  handleClose
}: Props) => {
  return (
    <BootstrapDialog
      onClose={ handleClose }
      open={ isOpen }
      onClick={ handleClose }
    >
      <DialogContent onClick={ (e) => ( e.stopPropagation() ) }>
        { children }
      </DialogContent>
    </BootstrapDialog>
  );
};

Modal.defaultProps = {
  isCloseIcon: true,
} as Partial<Props>;
