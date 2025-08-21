"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import Kedarnath from "@/assets/charDhamImages/KedarnathImg.svg";
import Gangotri from "@/assets/charDhamImages/GangotriImg.svg";
import Badrinath from "@/assets/charDhamImages/BadrinathImg.svg";
import Yamunotri from "@/assets/charDhamImages/YamunotriImg.svg";
import CloseIcon from "@mui/icons-material/Close";
import { Modal, TextField, MenuItem, Grid, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import axiosInstance from "@/service/axiosInstance";
import axios from "axios";
import { useRouter } from "next/navigation";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
};

const CustomizedRoute = () => {
  const [dhamValue, setDhamValue] = useState("1");
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    noOfDham: "",
    dhamName: "",
    name: "",
    dateOfJourney: "",
    noOfPassenger: "",
    typeOfCar: "",
    message: "",
    contact: "",
    email: "",
  });
  const handleOpen = (value) => {
    setFormData({
      noOfDham: value.noOfDham,
      dhamName: value.title,
      name: "",
      dateOfJourney: "",
      noOfPassenger: "",
      typeOfCar: "",
      message: "",
      contact: "",
      email: "",
    });
    setOpen(true);
  };
  const handleClose = () => setOpen(false);
  const buttonArr = [
    {
      name: "1 Dham Packages",
      value: 1,
    },
    {
      name: "2 Dham Packages",
      value: 2,
    },
    {
      name: "4 Dham Packages",
      value: 3,
    },
  ];
  const charDhamData = [
    {
      title: "Yamunotri Dham",
      order: 1,
      noOfDham: "1 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Barkot",
        "Janki Chatti",
        "Yamunotri",
        "Delhi",
      ],
      image: Yamunotri.src,
    },
    {
      title: "Gangotri Dham",
      order: 1,
      noOfDham: "1 Dham Packages",
      cities: ["Delhi", "Haridwar", "Uttarkashi", "Gangotri", "Delhi"],
      image: Gangotri.src,
    },
    {
      title: "Kedarnath Dham",
      order: 1,
      noOfDham: "1 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Rudraprayag",
        "Guptkashi",
        "Sonprayag",
        "Kedarnath",
        "Delhi",
      ],
      image: Kedarnath.src,
    },
    {
      title: "Badrinath Dham",
      order: 1,
      noOfDham: "1 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Rudraprayag",
        "Pipalkoti",
        "Joshimath",
        "Badrinath",
        "Delhi",
      ],
      image: Badrinath.src,
    },
    {
      title: "Yamunotri-Gangotri Dham",
      order: 2,
      noOfDham: "2 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Yamunotri",
        "Uttarkashi",
        "Gangotri",
        "Delhi",
      ],
      image: Gangotri.src,
    },
    {
      title: "Kedarnath-Badrinath Dham",
      order: 2,
      noOfDham: "2 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Rudraprayag",
        "Guptkashi",
        "Sonprayag",
        "Kedarnath",
        "Badrinath",
        "Delhi",
      ],
      image: Badrinath.src,
    },
    {
      title: "Yamunotri-Kedarnath Dham",
      order: 2,
      noOfDham: "2 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Yamunotri",
        "Uttarkashi",
        "Guptkashi",
        "Sonprayag",
        "Kedarnath",
        "Delhi",
      ],
      image: Kedarnath.src,
    },
    {
      title: "Yamunotri-Badrinath Dham",
      order: 2,
      noOfDham: "2 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Yamunotri",
        "Uttarkashi",
        "Guptkashi",
        "Joshimath",
        "Badrinath",
        "Delhi",
      ],
      image: Yamunotri.src,
    },
    {
      title: "Char Dham",
      order: 3,
      noOfDham: "4 Dham Packages",
      cities: [
        "Delhi",
        "Haridwar",
        "Yamunotri",
        "Gangotri",
        "Kedarnath",
        "Badrinath",
        "Delhi",
      ],
      image: Yamunotri.src,
    },
  ];
  const carOptions = ["Sedan", "SUV", "Innova", "Tempo Traveller"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    }

    if (!formData.dateOfJourney) {
      newErrors.dateOfJourney = "Journey date must be in the future.";
    }

    if (
      !formData.noOfPassenger ||
      isNaN(formData.noOfPassenger) ||
      formData.noOfPassenger < 1
    ) {
      newErrors.noOfPassenger = "Enter a valid number of passengers.";
    }

    if (!formData.contact || !/^\d{10}$/.test(formData.contact)) {
      newErrors.contact = "Enter a valid 10-digit contact number.";
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.typeOfCar) {
      newErrors.typeOfCar = "Please select a car type.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleContactForm = async () => {
    if (validateForm()) {
      const response = await axiosInstance.post(
        `/global/app/v1/contactUs/offersQuery`,
        {
          name: formData.name,
          journeyDate: formData.dateOfJourney,
          noOfPassenger: formData.noOfPassenger,
          description: formData.message,
          contact: formData.contact,
          email: formData.email,
          carType: formData.typeOfCar,
          slug: "/char-dham-car-rental-package",
          type: "USER",
          noOfDham: formData.noOfDham,
          dhamName: formData.dhamName,
        },
        {
          headers: {
            Authorization: "Basic aGFyc2g6MTIz",
          },
        }
      );
      if (response.status == 200) {
        console.log("email send");
        handleClose();
        router.push("/thank-you");
      }
    }
  };
  return (
    <>
      <div>
        <Container>
          <div className="flex flex-col gap-5 max-md:px-4">
            <div>
              <h2 className="mx-auto font-bold text-[#000088] text-[32px] max-md:text-[24px] text-center">
                Pick a Customized Route:
              </h2>
            </div>
            {/* button */}
            <div className="flex items-center justify-center gap-8 max-md:gap-2">
              {buttonArr.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setDhamValue(item.value)}
                  className={`${
                    dhamValue == item.value
                      ? "bg-[#000088] text-white"
                      : "border border-[#000088] text-[#000088]"
                  } rounded-[8px] px-10 py-4 max-md:px-2 max-md:py-1 max-md:text-[14px] font-semibold`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="max-md:overflow-x-scroll overflow-hidden w-[100%] py-3 px-1">
              <Swiper
                breakpoints={{
                  320: {
                    slidesPerView: 1.3,
                    spaceBetween: 5,
                  },
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                }}
              >
                {charDhamData
                  .filter((ele) => ele.order == dhamValue)
                  .map((item, i) => (
                    <SwiperSlide key={i} className="w-[260px] max-md:w-[260px]">
                      <div className="h-[532px] w-[275px] flex flex-col max-md:w-[260px] bg-[#EAF6FE]  rounded-[8px] whitespace-nowrap">
                        <div>
                          <img
                            src={item.image}
                            alt=""
                            className="max-md:w-[260px] w-[275px] object-cover"
                          />
                        </div>
                        <div className="p-5 flex flex-col justify-between w-full h-full">
                          <div>
                            <h3 className="text-[18px] max-md:text-[16px] text-[#000088] font-bold mb-2 whitespace-nowrap">
                              {item.title}
                            </h3>
                            <div className="text-gray-600 ml-4 flex flex-col gap-1">
                              <ul className="list-disc">
                                {" "}
                                {item.cities.map((element, idx) => (
                                  <li key={idx}>{element}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="justify-self-end">
                            <button
                              onClick={() => handleOpen(item)}
                              className="bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] shadow-xl border-[#0874F8] border text-white rounded-[30px] px-4 py-1 "
                            >
                              Contact Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
            <div>
              <p className="bg-[#000088] text-white p-3 rounded-[12px] mb-[60px] text-center">
                For more information about our Char Dham Yatra packages or any
                assistance, feel free to contact us at&nbsp;
                <a
                  href="tel:+919266135286"
                  className="underline text-white font-bold"
                >
                  +91-9266135286
                </a>
                &nbsp;or&nbsp;
                <a
                  href="mailto:bdmnorth@wticab.com"
                  className="underline text-white font-bold"
                >
                  bdmnorth@wticab.com
                </a>
                
              </p>
            </div>
          </div>
        </Container>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="max-md:w-[80%] rounded-[12px]">
          <Box p={3}>
            <div className="relative">
              <h3 className="mb-[30px] text-xl font-semibold">Contact Us</h3>
              <button
                className={"absolute top-1 right-0"}
                onClick={handleClose}
              >
                <CloseIcon />
              </button>
            </div>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  className="font-semibold"
                  label="No of Dham"
                  name="noOfDham"
                  value={formData.noOfDham}
                  disabled={true}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  className="font-semibold"
                  fullWidth
                  size="small"
                  label="Which Dham"
                  name="dhamName"
                  value={formData.dhamName}
                  disabled={true}

                  //   onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Name"
                  name="name"
                  value={formData.name}
                  required={true}
                  onChange={handleChange}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name}</p>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Date of Journey"
                  name="dateOfJourney"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={formData.dateOfJourney}
                  required={true}
                  onChange={handleChange}
                />
                {errors.dateOfJourney && (
                  <p className="text-red-500 text-sm">{errors.dateOfJourney}</p>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="No. of Passenger"
                  name="noOfPassenger"
                  type="number"
                  value={formData.noOfPassenger}
                  required={true}
                  onChange={handleChange}
                />
                {errors.noOfPassenger && (
                  <p className="text-red-500 text-sm">{errors.noOfPassenger}</p>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Email"
                  name="email"
                  type="data"
                  value={formData.email}
                  required={true}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Phone"
                  className="text-[12px]"
                  name="contact"
                  type="number"
                  value={formData.phone}
                  required={true}
                  onChange={handleChange}
                />
                {errors.contact && (
                  <p className="text-red-500 text-sm">{errors.contact}</p>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Type of Car"
                  name="typeOfCar"
                  value={formData.typeOfCar}
                  required={true}
                  onChange={handleChange}
                >
                  {carOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
                {errors.typeOfCar && (
                  <p className="text-red-500 text-sm">{errors.typeOfCar}</p>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  multiline
                  rows={2}
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
            <div className="flex items-center justify-center mt-2">
              <button
                onClick={handleContactForm}
                className="bg-blue-500 text-white px-4 font-semibold py-2 rounded-[12px]"
              >
                Submit
              </button>
            </div>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default CustomizedRoute;
