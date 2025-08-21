"use client";
import { Formik } from "formik";
import React, { useState } from "react";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { usePathname } from "next/navigation";

import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import DoneIcon from "@mui/icons-material/Done";
import ClearIcon from "@mui/icons-material/Clear";
import axiosInstance from "@/service/axiosInstance";
import { useRouter } from "next/navigation";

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

  return errors;
};

const ContactForm = () => {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const router = useRouter();

  return (
    <>
      <div>
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const response = await axiosInstance.post(
                `/global/app/v1/contactUs/addContactUsQuery`,
                {
                  name: values.name,
                  contact: values.number,
                  email: values.email,
                  location: values.location,
                  description: values.message,
                  type: `VENDOR`,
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
              router.push("/thank-you");
              // console.log("Response:", response.data);
            } catch (error) {
              console.error("Error submitting form:", error);
            } finally {
              setSubmitting(false);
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
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div className="w-full flex justify-between gap-3">
                  <div className="w-full flex flex-col">
                    <input
                      type="text"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#202020] placeholder:text-[#878787] placeholder:text-[16px] focus:outline-none"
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
                      className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#202020] placeholder:text-[#878787] placeholder:text-[16px]  focus:outline-none"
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
                      className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#202020] placeholder:text-[#878787] placeholder:text-[16px]  focus:outline-none"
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
                      className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#202020] placeholder:text-[#878787] placeholder:text-[16px]  focus:outline-none"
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
                      className="w-full py-[12px] px-[16px] rounded-[12px] font-normal text-[16px] text-[#202020] placeholder:text-[#878787] placeholder:text-[16px]  focus:outline-none"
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
                    className="primary_gradient_color py-[8px] w-full rounded-[20px] text-[#fff] font-medium text-[20px]"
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
                Our team is reviewing your request and will reach out to you
                shortly. Please keep your phone or email accessible for a prompt
                response. Thank you for choosing our service!
              </p>
            </div>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default ContactForm;
