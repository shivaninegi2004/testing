"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import Contactus from "@/assets/image/ContactUs.svg";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Formik } from "formik";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import DoneIcon from "@mui/icons-material/Done";
import ClearIcon from "@mui/icons-material/Clear";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  border: "none",
  outline: "none",
  p: 2,
};

import { RiFacebookCircleFill } from "react-icons/ri";
import {
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";
import Link from "next/link";
import OurOfficeAddress from "@/components/OurOfficeAddress/OurOfficeAddress";
import { usePathname } from "next/navigation";

const initialValues = {
  name: "",
  location: "",
  number: "",
  email: "",
  message: "",
};

const validate = (values) => {
  const errors = {};

  if (!values.name) {
    errors.name = "required";
  }
  if (!values.location) {
    errors.location = "required";
  }
  if (!values.number) {
    // console.log(values.number.length != 10 && values.number);
    errors.number = "required";
  }
  if (values.number.length != 10 && values.number) {
    errors.number = "Contact must be 10 digits !";
  }
  if (!values.email) {
    errors.email = "required";
  }
  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }
  if (!values.message) {
    errors.message = "required";
  }

  console.log(errors);

  return errors;
};

const ContactClientPage = () => {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <>
      <div className="bg-[#EDEDF3]">
        <div className="w-full relative  h-[360px]">
          <img src={Contactus.src} alt="" className="w-full" />
          <h1 className="text-white text-5xl font-semibold absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            Contact Us
          </h1>
        </div>
        <Container>
          <div className="bg-white mt-16 p-10 rounded-[20px] grid grid-cols-2 gap-5 max-lg:grid-cols-1">
            <div className="text-[#595959]  border-r-[1px] border-r-[#BDBDBD] p-5 flex flex-col gap-10">
              {/* contact Info */}
              <div>
                <h2 className="text-4xl font-semibold">
                  Contact Information
                  <span className="bg-[orange] ml-3 h-[10px] w-[52px] inline-block rounded-2xl"></span>
                </h2>
              </div>
              {/* query and Support */}
              <div className="flex flex-col gap-6">
                {/* Enquiry */}
                <div className=" gap-5 flex items-center">
                  <div>
                    <span className="p-2 rounded-lg  bg-[#D4D4D4] flex items-center justify-center ">
                      <EmailOutlinedIcon
                        sx={{ fontSize: "48px", color: "white" }}
                      />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-[20px]">
                      Send your query
                    </h3>
                    <p className="text-[#767676] ">info@wticabs.com</p>
                  </div>
                </div>
                <div className=" border-t-[1px] border-[#BDBDBD] w-[80%] h-[1px]"></div>
                {/* Support */}
                <div>
                  <div className="gap-5 flex items-center">
                    <div>
                      <span className=" p-2 rounded-lg  bg-[#D4D4D4] flex items-center justify-center ">
                        <SupportAgentIcon
                          sx={{ fontSize: "48px", color: "white" }}
                        />
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-semibold text-[20px]">
                        Priority Support
                      </h3>
                      <p className="text-[#767676] ">
                        011-45434500, 9250057902
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Follow us */}
              <div>
                <h3 className=" text-[20px] font-semibold my-3">Follow Us</h3>
                <div className="flex gap-3 items-center">
                  <span className="p-2 bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]  rounded-full">
                    <RiFacebookCircleFill className="text-xl text-white" />
                  </span>
                  <span className="p-2 bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]  rounded-full">
                    <FaXTwitter className="text-xl text-white" />
                  </span>
                  <span className="p-2 bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]  rounded-full">
                    <FaLinkedinIn className="text-xl text-white" />
                  </span>
                  <span className="p-2 bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]  rounded-full">
                    <FaYoutube className="text-xl text-white" />
                  </span>
                  <span className="p-2 bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]  rounded-full">
                    <FaInstagram className="text-xl text-white" />
                  </span>
                </div>
              </div>
            </div>
            {/* Contact Form */}
            <div className="p-5">
              <div>
                <Formik
                  initialValues={initialValues}
                  validate={validate}
                  onSubmit={async (values, { setSubmitting, resetForm }) => {
                    try {
                      const response = await axios.post(
                        `${baseUrl.baseUrl}/global/app/v1/contactUs/addContactUsQuery`,
                        {
                          name: values.name,
                          contact: values.number,
                          email: values.email,
                          location: values.location,
                          description: values.message,
                          type: "VENDOR",
                          slug: pathName,
                        },
                        {
                          headers: {
                            Authorization: "Basic aGFyc2g6MTIz",
                          },
                        }
                      );
                      handleOpen();
                      resetForm();
                      // console.log("Response:", response.data);
                    } catch (error) {
                      console.error("Error submitting form:", error);
                    } finally {
                      setSubmitting(false);
                      setTimeout(() => {
                        handleClose();
                      }, 5000);
                    }
                  }}
                >
                  {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                    resetForm,
                  }) => {
                    // console.log(values);
                    return (
                      <form
                        className="flex flex-col gap-6"
                        onSubmit={handleSubmit}
                      >
                        <div className="w-full flex justify-between gap-3">
                          <div className="w-full flex flex-col">
                            <input
                              type="text"
                              name="name"
                              value={values.name}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#878787] placeholder:text-[#878787] placeholder:text-[16px] border border-[#BDBDBD] focus:outline-none"
                              placeholder="Your Name"
                            />
                            {errors.name && touched.name && (
                              <span className="text-[14px] text-red-600 font-normal">
                                {errors.name}
                              </span>
                            )}
                          </div>
                          <div className="w-full flex flex-col">
                            <input
                              type="text"
                              name="location"
                              value={values.location}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#878787] placeholder:text-[#878787] placeholder:text-[16px] border border-[#BDBDBD] focus:outline-none"
                              placeholder="Location"
                            />
                            {errors.location && touched.location && (
                              <span className="text-[14px] text-red-600 font-normal">
                                {errors.location}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="w-full flex justify-between gap-3">
                          <div className="w-full flex flex-col">
                            <input
                              type="text"
                              name="number"
                              value={values.number}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#878787] placeholder:text-[#878787] placeholder:text-[16px] border border-[#BDBDBD] focus:outline-none"
                              placeholder="Contact Number"
                            />
                            {errors.number && touched.number && (
                              <span className="text-[14px] text-red-600 font-normal">
                                {errors.number}
                              </span>
                            )}
                          </div>
                          <div className="w-full flex flex-col">
                            <input
                              type="text"
                              name="email"
                              value={values.email}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#878787] placeholder:text-[#878787] placeholder:text-[16px] border border-[#BDBDBD] focus:outline-none"
                              placeholder="Email Address"
                            />
                            {errors.email && touched.email && (
                              <span className="text-[14px] text-red-600 font-normal">
                                {" "}
                                {errors.email}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="w-full flex justify-between gap-3">
                          <div className="w-full flex flex-col">
                            <textarea
                              rows={5}
                              name="message"
                              value={values.message}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#878787] placeholder:text-[#878787] placeholder:text-[16px] border border-[#BDBDBD] focus:outline-none"
                              placeholder="Write Requirement Details"
                            ></textarea>

                            {errors.message && touched.message && (
                              <span className="text-[14px] text-red-600 font-normal">
                                {" "}
                                {errors.message}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="w-full flex justify-between gap-3">
                          <button
                            className="primary_gradient_color py-[8px] w-full rounded-[12px] text-[#fff] font-medium text-[20px]"
                            type="submit"
                            disabled={isSubmitting}
                          >
                            Submit
                          </button>
                        </div>
                      </form>
                    );
                  }}
                </Formik>
              </div>
            </div>
          </div>
          {/* our office section */}
          <div className="my-10">
            <OurOfficeAddress />
          </div>
        </Container>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="rounded-[12px]">
          <div className="text-center flex justify-center items-center flex-col relative gap-7 py-6  px-10">
            <button className="absolute top-0 right-0" onClick={handleClose}>
              <ClearIcon />
            </button>
            <div>
              <p className="p-4  bg-gradient-to-r from-[#13D002] to-[#00B318] h-[64px] w-[64px] flex items-center justify-center rounded-[12px]">
                <DoneIcon
                  className="text-white  font-semibold "
                  sx={{ fontSize: "48px", color: "white" }}
                />
              </p>
            </div>
            <div className="flex justify-center items-center">
              <p className="text-[24px] font-bold w-[80%]">
                Thank you for the request, we’ll get in contact within 1 hour.
              </p>
            </div>
            <div>
              <p className="text-[#9B9B9B] font-medium">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry standard dummy text
                ever since the 1500s
              </p>
            </div>
            <div>
              <p className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] rounded-xl  px-4 py-3 text-white font-medium cursor-pointer">
                <Link href="/">Go to Homepage</Link>
              </p>
            </div>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default ContactClientPage;
