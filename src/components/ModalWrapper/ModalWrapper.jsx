import React from "react";
import { Modal, Box } from "@mui/material";

const ModalWrapper = ({ open, onClose, children }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      {children}
    </Modal>
  );
};

export default ModalWrapper;
