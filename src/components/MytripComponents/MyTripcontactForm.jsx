"use client";

import { Formik } from "formik";
import React, { useState } from "react";
import Container from "../Container/Container";
import axiosInstance from "@/service/axiosInstance";
import { useRouter, usePathname } from "next/navigation";
import contactImg from "@/assets/image/myTripImages/contactImg.svg";
import call_icon from "@/assets/image/myTripImages/call_icon.svg";
import email_icon from "@/assets/image/myTripImages/email_icon.svg";
import location_icon from "@/assets/image/myTripImages/location_icon.svg";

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
  number: "",
  email: "",
  location: "location",
  message: "",
};

const validate = (values) => {
  const errors = {};

  if (!values.name) errors.name = "required";

  // Phone validation: only digits and exactly 10 characters
  if (!values.number) {
    errors.number = "required";
  } else if (!/^\d{10}$/.test(values.number)) {
    errors.number = "Enter a valid 10-digit mobile number";
  }

  if (!values.email) {
    errors.email = "required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }

  if (!values.message) errors.message = "required";

  return errors;
};

const ContactForm = () => {
  const pathName = usePathname();
  const router = useRouter();

  return (
    <Container>
      <div className="bg-white rounded-[16px] shadow-md py-[60px] max-md:py-5 px-[40px] max-md:px-4 max-md:mx-4 flex flex-col md:flex-row gap-[86px]">
        <div className="w-full md:w-1/2">
          <h3 className="text-[#7878FF] text-[22px] font-semibold mb-[16px]">
            Get in touch
          </h3>
          <h2 className="text-[#1D1D1D] text-[30px] leading-[32px] font-bold mb-[28px]">
            We are here for you! How can we help?
          </h2>
          <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              try {
                await axiosInstance.post(
                  "/global/app/v1/contactUs/addContactUsQuery",
                  {
                    name: values.name,
                    contact: values.number,
                    email: values.email,
                    location: values.location, // no location now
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
                resetForm();
                router.push("/thank-you");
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
            }) => (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-[20px]"
              >
                <input
                  type="text"
                  name="name"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.name}
                  placeholder="Enter your full name"
                  className={`h-[60px] w-[546px] max-md:w-full rounded-[12px] pl-[20px] bg-[#F5F5FF] ${
                    errors.name && touched.name ? "border border-red-500" : ""
                  }`}
                />
                <input
                  type="text"
                  name="number"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                    if (value.length <= 10)
                      handleChange({ target: { name: "number", value } });
                  }}
                  onBlur={handleBlur}
                  value={values.number}
                  placeholder="Enter mobile number"
                  className={`h-[60px] w-[546px] max-md:w-full  rounded-[12px] pl-[20px] bg-[#F5F5FF] ${
                    errors.number && touched.number
                      ? "border border-red-500"
                      : ""
                  }`}
                />

                <input
                  type="text"
                  name="email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Enter email address"
                  className={`h-[60px] w-[546px] max-md:w-full  rounded-[12px] pl-[20px] bg-[#F5F5FF] ${
                    errors.email && touched.email ? "border border-red-500" : ""
                  }`}
                />

                <textarea
                  name="message"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.message}
                  placeholder="Your Message"
                  className={`h-[100px] w-[546px] max-md:w-full  rounded-[12px] pt-[22px] pl-[20px] bg-[#F5F5FF] ${
                    errors.message && touched.message
                      ? "border border-red-500"
                      : ""
                  }`}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#6C63FF] to-[#6E8BFF] text-white rounded-[12px] py-2 text-[18px] font-medium"
                >
                  Submit
                </button>
              </form>
            )}
          </Formik>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-start justify-start gap-6">
          <img src={contactImg.src} alt="contact" className="w-[90%] mx-auto" />
          <div className="flex items-center gap-3">
            <img src={call_icon.src} />
            <p className="text-[#1D1D1D] text-[16px] font-bold">
              011-45434500, +91 9250057902
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src={email_icon.src} />
            <p className="text-[#1D1D1D] font-bold text-[16px]">
              info@wti.cabs
            </p>
          </div>
          <div className="flex items-start gap-3">
            <img src={location_icon.src} />
            <p className="text-[#1D1D1D] font-bold text-[16px]">
              3rd Floor, D21, Corporate Park, Sector-21, Dwarka,
              <br />
              New Delhi - 110077
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ContactForm;
