import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AlertDialogBox({
  dialogBool,
  setDialogBool,
  orderData = {},
  orderBool = false,
  directUpdate = false,
  newtotalFare = 0,
  finalOrderFunction = () => {},
  updateTheReservation = () => {},
  paymentType = "FULL",
}) {
  console.log(orderBool, orderData);
  const handleClose = () => {
    setDialogBool(false);
  };
  const oldAmount = newtotalFare - orderData?.amount_due / 100;
  return (
    <React.Fragment>
      <Dialog
        open={dialogBool}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        {directUpdate && (
          <>
            <DialogTitle>
              {"Are you sure you want to modify the Booking?"}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-slide-description">
                Changing date or time may affect the fare
              </DialogContentText>
            </DialogContent>
            {/* sx={{ justifyContent: 'center' }} */}
            <DialogActions>
              <button
                onClick={updateTheReservation}
                className="bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] px-4 py-2 rounded text-white font-semibold"
              >
                Yes
              </button>
              <Button onClick={handleClose}>No</Button>
            </DialogActions>
          </>
        )}

        {orderBool && orderData.amount != 0 && (
          <>
            <DialogTitle sx={{ textAlign: "center" }}>
              <span className="font-semibold">
                {"Confirm Booking Modification"}
              </span>
            </DialogTitle>
            <DialogContent className="flex flex-col gap-1">
              {paymentType == "FULL" ? (
                <DialogContentText
                  id="alert-dialog-slide-description"
                  className="mb-2"
                >
                  Please pay the additional amount to confirm your booking
                  modification.
                </DialogContentText>
              ) : (
                <DialogContentText
                  id="alert-dialog-slide-description"
                  className="mb-2"
                >
                  Since you chose Part Payment, you must clear the remaining
                  balance along with any modification charges to complete the
                  booking change
                </DialogContentText>
              )}
              <DialogContentText
                id="alert-dialog-slide-description"
                className="flex justify-between items-center text-lg pt-3"
              >
                <span className="font-medium ">New Amount: </span>{" "}
                <span className="font-medium  text-black">{(newtotalFare).toFixed(2)}</span>
              </DialogContentText>
              <DialogContentText
                id="alert-dialog-slide-description"
                className="flex justify-between items-center text-lg"
              >
                <span className="font-medium ">Previous Paid Amount: </span>{" "}
                <span className="font-medium  text-black">{(oldAmount).toFixed(2)}</span>
              </DialogContentText>

              <DialogContentText
                id="alert-dialog-slide-description"
                className="flex justify-between items-center border-t border-black/40 pt-2 text-lg"
              >
                <span className="font-medium ">Payable Amount: </span>
                {""}
                <span className="font-semibold  text-black">
                  {(orderData?.amount_due / 100).toFixed(2)}
                </span>
              </DialogContentText>
            </DialogContent>
            <></>
            <DialogActions sx={{ justifyContent: "center" }} className="mb-2">
              <button
                onClick={finalOrderFunction}
                className="bg-orange-400 px-4 py-2 rounded text-white font-semibold"
              >
                Pay Now
              </button>
              <Button onClick={handleClose}>Cancel</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </React.Fragment>
  );
}
