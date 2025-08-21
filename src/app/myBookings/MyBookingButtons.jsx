"use client";
import React, { useState, useEffect } from "react";
import Modal from "@mui/joy/Modal";
import ModalDialog from "@mui/joy/ModalDialog";
import { Transition } from "react-transition-group";
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
} from "@mui/material";
import Privacy from "@/assets/image/Privacy.svg";
import CloseIcon from "@mui/icons-material/Close";
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { IconMenuItem, NestedMenuItem } from "mui-nested-menu";
import { FaAngleDown, FaCaretLeft } from "react-icons/fa6";
import { MdChevronLeft } from "react-icons/md";
import { DateTime, Duration } from "luxon";

const areSureModelStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "400",
  backgroundColor: "#fff",
  borderRadius: 8,
};

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const MyBookingButtons = ({
  index,
  startTime,
  item,
  handleCancelBooking,
  cancelModalOpen,
  setCancelModalOpen,
  cancelReason,
  bookingStatus,
  setCancelReason,
  handleUpdateOpen = () => {},
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [isManageBookingOpen, setIsManageBookingOpen] = useState(false);
  const open = Boolean(anchorEl);
  const [areSureToCancel, setAreSureToCancel] = useState(false);

  const handleClick = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const [disabled, setDisabled] = useState(true);
  const handleCancelModal = () => {
    setDisabled(true);
    setCancelModalOpen(true);
  };
  useEffect(() => {
    setDisabled(true);
  }, []);

  const selectedCancelReasonHandler = (event) => {
    setCancelReason(event.target.value);
  };

  function checkTimeTwoHourBefore() {
    if(item.countryName!="india") return false;

    const bookingStartTime = DateTime.fromISO(item.start_time).setZone(
      item.timeZone
    );
    const currentTime = DateTime.now();
    const diffInMillis = bookingStartTime.toMillis() - currentTime.toMillis();
    const twoHoursInMillis = Duration.fromObject({ hours: 2 }).as(
      "milliseconds"
    );
    const canModify = diffInMillis > twoHoursInMillis;
    return canModify;
    // console.log("Can modify?", item.start_time, canModify);
  }
  // checkTimeTwoHourBefore();

  return (
    <>
      {/* {index == 0 && (
        <button className="border-none outline-none text-white text-[20px] bg-gradient-to-tr from-[#EB840C] to-[#EF5600] rounded-[12px] px-[24px] py-[12px] hover:scale-[1.03]">
          Manage Booking
        </button>
      )} */}
      {bookingStatus == "CONFIRMED" && (
        <div className="relative">
          {/* CANCEL BOOKING */}

          <button
            className="border-none outline-none text-[#7878FF] text-[16px] bg-[#fff] rounded-[12px] px-[16px] py-[8px] hover:scale-[1.03]"
            // onClick={handleClick}
            onClick={() => setIsManageBookingOpen(!isManageBookingOpen)}
          >
            <PiDotsThreeOutlineVerticalFill />
          </button>
          {/* <button
            className="border-none outline-none text-white text-[12px] bg-[#E11300] rounded-[12px] px-[16px] py-[8px] hover:scale-[1.03]"
            onClick={handleCancelModal}
          >
            Cancel Booking
          </button> */}
          {isManageBookingOpen && (
            <div className="absolute right-0 shadow-[0px_0px_12px_0px_#64646440] ">
              <button className="relative whitespace-nowrap  group text-[#4c4c4c] py-2 px-3 rounded-[4px] bg-white hover:bg-[#f4f4f4]">
                <span className="flex gap-1 items-center text-[#7878FF]">
                  <span>
                    <MdChevronLeft className="text-[24px]" />
                  </span>{" "}
                  Manage Booking
                </span>
                <div className="absolute left-[-100%]  flex-col group-hover:flex hidden w-full bg-white shadow-[0px_0px_12px_0px_#64646440] z-40 rounded-[4px] ">
                  <button
                    className="relative text-left whitespace-nowrap text-[#4c4c4c] py-2 px-3 rounded-[4px] bg-white hover:bg-[#f4f4f4] cursor-pointer"
                    onClick={() => {
                      setIsManageBookingOpen(false);
                      handleCancelModal();
                    }}
                  >
                    Cancel Booking
                  </button>
                  {/* show button 2 hour before start time */}
                  {checkTimeTwoHourBefore() && (
                    <button
                      className="relative text-left whitespace-nowrap text-[#4c4c4c] py-2 px-3 rounded-[4px] bg-white hover:bg-[#f4f4f4] cursor-pointer"
                      onClick={() => handleUpdateOpen(true)}
                    >
                      Modify
                    </button>
                  )}
                </div>
              </button>
            </div>
          )}
        </div>
      )}
      {/* {bookingStatus == "COMPLETED" && (
        <>
          <button
            onClick={()=>{}}
            className="border-none outline-none text-white text-[20px] bg-gradient-to-tr from-[#EB840C] to-[#EF5600] rounded-[12px] px-[24px] py-[12px] hover:scale-[1.03]"
          >
            Book Again
          </button>

          <button
            className="border-none outline-none text-[#7878FF] underline underline-offset-4 text-[20px] bg-[#F3F3FF] font-semibold rounded-[12px] px-[24px] py-[12px] hover:scale-[1.03]"
            onClick={()=>{}}
          >
            Add Review
          </button>
        </>
      )} */}
      {cancelModalOpen && (
        <React.Fragment>
          <Transition in={cancelModalOpen} timeout={400}>
            {(state) => (
              <Modal
                className="h-full"
                keepMounted
                open={!["exited", "exiting"].includes(state)}
                onClose={() => setCancelModalOpen(false)}
                slotProps={{
                  backdrop: {
                    sx: {
                      height: "100%",
                      opacity: 0,
                      backdropFilter: "none",
                      transition: `opacity 400ms, backdrop-filter 400ms`,
                      ...{
                        entering: { opacity: 1, backdropFilter: "blur(2px)" },
                        entered: { opacity: 1, backdropFilter: "blur(2px)" },
                      }[state],
                    },
                  },
                }}
                sx={[
                  state === "exited"
                    ? { visibility: "hidden" }
                    : { visibility: "visible" },
                ]}
              >
                <ModalDialog
                  className="w-[740px] h-fit overflow-y-scroll scrollbar-hide bg-white rounded-full relative"
                  sx={{
                    borderRadius: 20,
                    paddingBottom: "0px",
                    opacity: 0,
                    fontFamily: "__Lato_f88387, __Lato_Fallback_f88387",
                    transition: `opacity 300ms`,
                    ...{
                      entering: { opacity: 1 },
                      entered: { opacity: 1 },
                    }[state],
                  }}
                >
                  <button
                    className="absolute top-4 right-4"
                    onClick={() => setCancelModalOpen(false)}
                  >
                    <CloseIcon />
                  </button>
                  <h2 className="text-[#130B50] text-[20px] text-center font-semibold px-10 pt-2">
                    Cancel Booking
                  </h2>
                  <div className="h-[1px] w-full bg-[#CECECE]"></div>
                  {/* <div
                    className="px-10 pb-10 flex flex-col gap-5 items-center"
                    style={{ maxHeight: "450px" }}
                  >
                    <div className="flex items-center justify-center text-[#747373] text-[16px] font-medium  gap-2">
                      Are you sure you want to cancel Booking?
                    </div>

                    <div className="flex justify-center gap-4">
                      <button
                        onClick={handleCancelBooking}
                        className={`text-[16px] text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600]
                         px-[14px] py-2 font-medium rounded-[12px] outline-none`}
                    
                      >
                        Cancel My Booking
                      </button>
                      <button
                        className="text-[16px] text-white px-[14px] py-2 font-medium rounded-[12px] bg-[#949494]"
                        onClick={() => setCancelModalOpen(false)}
                      >
                        Not Now
                      </button>
                    </div>
                    <div className="w-[530px] h-[72px] bg-[#EFEFFF] rounded-[4px] flex gap-2 items-center px-3 mt-2 py-3">
                      <div>
                        <img
                          src={Privacy.src}
                          alt=""
                          className="w-[48px] h-[48px]"
                        />
                      </div>
                      <div className="text-center text-[#7D7D93]">
                        <p className="font-semibold text-left">Refund Policy</p>
                        <p className="text-[12px]">
                          *Cancellations within 1 hour of the booking start time
                          are not eligible for a refund.
                        </p>
                      </div>
                    </div>
                  </div> */}

                  <div className="flex flex-col gap-1 w-full">
                    <p className="text-[16px] text-[#333333] font-medium">
                      Choose a Reason for Booking Cancellation
                    </p>
                    <div className="flex flex-col gap-1 w-full px-3 py-2 border border-[#EBEBEB] rounded-[12px]">
                      <FormControl>
                        <FormLabel id="demo-radio-buttons-group-label">
                          <span className="text-[#A8A8A8] text-[16px] font-semibold">
                            Select Reason
                          </span>
                        </FormLabel>
                        <RadioGroup
                          aria-labelledby="demo-radio-buttons-group-label"
                          value={cancelReason} // Controlled component
                          onChange={selectedCancelReasonHandler} // Handle change
                          name="radio-buttons-group"
                          // sx={{  }}
                          className="flex justify-between items-center py-3 flex-col w-full px-3"
                        >
                          <FormControlLabel
                            value="Changes in Plan"
                            control={<Radio />}
                            label="Changes in Plan"
                            sx={{
                              borderBottom: 1,
                              borderColor: "#EBEBEB",
                              width: "100%",
                            }}
                          />
                          <FormControlLabel
                            value="Selected Wrong Pick-up"
                            control={<Radio />}
                            label="Selected Wrong Pick-up"
                            sx={{
                              borderBottom: 1,
                              borderColor: "#EBEBEB",
                              width: "100%",
                            }}
                          />
                          <FormControlLabel
                            value="Selected wrong vehicle"
                            control={<Radio />}
                            label="Selected wrong vehicle"
                            sx={{
                              borderBottom: 1,
                              borderColor: "#EBEBEB",
                              width: "100%",
                            }}
                          />
                          <FormControlLabel
                            value="Selected Wrong drop-off"
                            control={<Radio />}
                            label="Selected Wrong drop-off"
                            sx={{
                              borderBottom: 1,
                              borderColor: "#EBEBEB",
                              width: "100%",
                            }}
                          />
                          <FormControlLabel
                            value="other"
                            control={<Radio />}
                            label="Other"
                            sx={{
                              width: "100%",
                            }}
                          />
                        </RadioGroup>
                      </FormControl>
                    </div>
                    <div className="flex justify-start gap-4 py-5">
                      <button
                        // onClick={handleCancelBooking}
                        onClick={() => {
                          setCancelModalOpen(false);
                          setAreSureToCancel(true);
                        }}
                        disabled={cancelReason == ""}
                        className={`text-[16px] text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600]
                         px-[14px] py-1 font-medium rounded-[12px] outline-none`}
                      >
                        Cancel My Booking
                      </button>
                      <button
                        className="text-[16px] text-white px-[14px] py-2 font-medium rounded-[12px] bg-[#949494]"
                        onClick={() => setCancelModalOpen(false)}
                      >
                        Not Now
                      </button>
                    </div>
                  </div>
                </ModalDialog>
              </Modal>
            )}
          </Transition>
        </React.Fragment>
      )}

      <Modal open={areSureToCancel} sx={areSureModelStyle}>
        <div className="flex flex-col items-center justify-center w-full h-full bg-white shadow-[0px_0px_12px_0px_#64646440]">
          <div
            className="px-10 pb-10 flex flex-col gap-5 items-center"
            style={{ maxHeight: "450px" }}
          >
            <div className="flex items-center justify-center text-[#747373] text-[16px] font-medium  gap-2">
              Are you sure you want to cancel Booking?
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setAreSureToCancel(false);
                  handleCancelBooking();
                }}
                className={`text-[16px] text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600]
                         px-[14px] py-2 font-medium rounded-[12px] outline-none`}
              >
                Cancel My Booking
              </button>
              <button
                className="text-[16px] text-white px-[14px] py-2 font-medium rounded-[12px] bg-[#949494]"
                onClick={() => {
                  setAreSureToCancel(false);
                  setCancelModalOpen(false);
                }}
              >
                Not Now
              </button>
            </div>
            <div className="w-[530px] h-[72px] bg-[#EFEFFF] rounded-[4px] flex gap-2 items-center px-3 mt-2 py-3">
              <div>
                <img src={Privacy.src} alt="" className="w-[48px] h-[48px]" />
              </div>
              <div className="text-center text-[#7D7D93]">
                <p className="font-semibold text-left">Refund Policy</p>
                <p className="text-[12px]">
                  *Cancellations within 1 hour of the booking start time are not
                  eligible for a refund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MyBookingButtons;
