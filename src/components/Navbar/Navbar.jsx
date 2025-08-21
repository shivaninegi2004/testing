"use client";
import React, { useEffect, useState, useRef } from "react";
import InActiveSelfDriveTabImg from "../../assets/image/inactive_selfdrive_tab_img.svg";
import WtiBlueLogoImg from "../../assets/image/wti_blue_logo_img.svg";
import WtiWhiteLogoImg from "../../assets/image/wti_white_logo_img.svg";
import FlagLogoImg from "../../assets/image/india_img.svg";
import DropDownArrowImg from "../../assets/image/dropdown_arrow_img.svg";
import ActiveCabsTabImg from "../../assets/image/active_cabs_tab_img.svg";
import Link from "next/link";
import Box from "@mui/material/Box";
import { Login } from "../../components/Login/Login";
import { useSelector, useDispatch } from "react-redux";
import { NavProfile } from "./NavProfile";
import ModalWrapper from "../ModalWrapper/ModalWrapper";
import { usePathname, useRouter } from "next/navigation";
import { MiniAboutProfile } from "./MiniAboutProfile";
import { HiOutlineGlobe } from "react-icons/hi";
import { HiOutlineCurrencyRupee } from "react-icons/hi2";
import { FaLanguage } from "react-icons/fa6";
import { IoMdCheckmark } from "react-icons/io";
import Image from "next/image";
import { baseUrl, baseUrlObj } from "@/baseUrl";
import {} from "@/lib/features/slices/userPersonalChoiceSlice";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import UAE from "@/assets/image/Flag_United_Arab_Emirates.png";
import {
  openModal,
  closeModal,
  toggleModal,
} from "@/lib/features/slices/loginModalSlice";
import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import { MdMenu } from "react-icons/md";
import { GrDocumentText } from "react-icons/gr";
import LogoutIcon from "@mui/icons-material/Logout";
import Drawer from "react-modern-drawer";
import { SiGoogletranslate } from "react-icons/si";
//import styles 👇
import "react-modern-drawer/dist/index.css";
import { FaUserCircle } from "react-icons/fa";
import { GrCurrency } from "react-icons/gr";
import { TbSettingsCog } from "react-icons/tb";
import { MdLink } from "react-icons/md";

import FooterFacebookImg from "@/assets/image/facebook_color_icon.svg";
import FooterTwitterImg from "@/assets/image/twitter_color_icon.svg";
import FooterLinkedInImg from "@/assets/image/footer_linkedin_img.svg";
import FooterYouTubeImg from "@/assets/image/youtube_color_icon.svg";
import FooterInstagramImg from "@/assets/image/instagram_color_icon.svg";
import LoginMobile from "../Login/LoginMobile";
import { addUserDetails, logout } from "@/lib/features/slices/userFormSlice";
import { availableCountryService, userTypeMap } from "@/utils/searchEngineMap";
import { allCountry, getAllCurrencyService } from "@/service/api_call_service";
import CurrencyOptionModal from "./CurrencyOptionModal";
import {
  setBaseCurrency,
  setCurrentCountry,
  setMultiplier,
  setSelectedCurrency,
  setSymbol,
} from "@/lib/features/slices/currencySlice";
import axios from "axios";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/service/axiosInstance";
import { Tooltip } from "@mui/material";
import ChooseCurrenyBtn from "./ChooseCurrenyBtn";
import FleetProBtn from "./FleetProBtn";
import CorporateB2bBtn from "./CorporateB2bBtn";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // bgcolor: "background.paper",
  // boxShadow: 24,
};

const countries = [
  {
    img: FlagLogoImg,
    text: "India",
    value: "india",
  },
  // {
  //   img: UAE,
  //   text: "UAE",
  //   value: "UAE",
  // },
];

const socialMediaArr = [
  {
    img: FooterFacebookImg,
    link: "https://www.facebook.com/WTicabs",
    alt: "",
  },
  {
    img: FooterTwitterImg,
    link: "https://x.com/wticabs",
    alt: "",
  },
  {
    img: FooterLinkedInImg,
    link: "https://www.linkedin.com/company/wti-cabs",
    alt: "",
  },
  {
    img: FooterYouTubeImg,
    link: "https://www.youtube.com/@wti_cabs",
    alt: "",
  },
  {
    img: FooterInstagramImg,
    link: "https://www.instagram.com/wti.cabs",
    alt: "",
  },
];

const Navbar = () => {
  const userPreffered = useSelector((store) => store.userPreferredReducer);

  // Get values from the currency slice
  const currencyState = useSelector((store) => store.currencyReducer);
  const baseCurrency = currencyState.baseCurrency;
  const selectedCurrency = currencyState.selectedCurrency;
  // const [multiplier, setMultiplier] = useState(currencyState.multiplier);

  const [isScrolled, setIsScrolled] = useState(false);
  const [profileAboutBool, setProfileAboutBool] = useState(false);
  const [isCountryDropDownOpen, setIsCountryDropDownOpen] = useState(false);
  const [selectedCountry, setSelectedcountry] = useState("india");
  const [isMobile, setIsMobile] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  const [isSideDrawerOpen, setIsSideDrawerOpen] = useState(false);
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false);
  const [allCurrency, setAllCurrency] = useState([]);

  const countryDropDownRef = useRef(null);
  const modalRef = useRef(null);
  const homeRoute = usePathname();
  const route = useRouter();

  const dispatch = useDispatch();

  // ------------------------------------ Login form
  const loginState = useSelector((store) => store?.loginReducer?.isOpen);
  // console.log(loginState);
  const [loginModal, setLoginModal] = useState(false);
  const handleOpen = () => {
    dispatch(openModal());
  };
  const handleClose = () => {
    dispatch(closeModal());
  };

  const getAllCurrencyHandler = async () => {
    try {
      const allCurr = await allCountry();
      setAllCurrency(allCurr);
    } catch (error) {
      console.log(e);
    }
  };

  useEffect(() => {
    getAllCurrencyHandler();
  }, []);

  useEffect(() => {
    const fetchGeoInfo = async () => {
      try {
        const response = await axios.get("https://ipapi.co/json/");
        const data = response.data;
        // console.log(data, "data 174");
        // const newbase =
        //   data.country_name.toLowerCase() === "india" ? "INR" : "USD";
        // const newsymbol =
        //   data.country_name.toLowerCase() === "india" ? "₹" : "$";

        const matchedCurrency = allCurrency.find(
          (currency) =>
            currency.label.toLowerCase() === data.country_name.toLowerCase()
        );

        // Default to USD/$ if not found
        const newbase = matchedCurrency ? matchedCurrency.value : "USD";
        const newsymbol = matchedCurrency ? matchedCurrency.symbol : "$";

        // console.log(newbase, "newbase");
        dispatch(setSelectedCurrency(newbase));
        dispatch(setBaseCurrency(newbase));
        dispatch(setSymbol(newsymbol));
        dispatch(setCurrentCountry(data.country_name.toLowerCase()));

        dispatch(setMultiplier(1));
      } catch (error) {
        console.error("Error fetching geo info:", error);
      }
    };

    // // Only run on the root path
    // console.log("nav bar 181", homeRoute);
    if (homeRoute === "/" && allCurrency.length !== 0) {
      fetchGeoInfo(); // Call the async function inside useEffect
    }
  }, [homeRoute, allCurrency]);

  // useEffect(() => {
  //   // Check if window object is available (client-side only)
  //   if (typeof window !== "undefined") {
  //     console.log("setWindowDimensions")
  //     console.log( window.innerWidth  ,  window.innerHeight, windowDimensions, "windowDimensions");
  //     setWindowDimensions({
  //       width: window.innerWidth,
  //       height: window.innerHeight,
  //     });
  //   }

  //   if (typeof window !== "undefined" &&  window.innerWidth< 1200) {
  //     setIsMobile(true);
  //   } else {
  //     setIsMobile(false);
  //   }
  // }, []);

  // useEffect(() => {
  //   // Check if window object is available (client-side only)
  //   if (typeof window !== "undefined") {
  //     console.log(window.innerWidth, "--", window.innerHeight);

  //     setWindowDimensions({
  //       width: window.innerWidth,
  //       height: window.innerHeight,
  //     });
  //   }

  //   setTimeout(() => {
  //     resize();
  //   }, 100);
  // }, [window.innerHeight, window.innerWidth]);

  // const resize = () => {
  //   console.log("resize Called");

  //   if (typeof window !== "undefined" && window.innerWidth < 1200) {
  //     setIsMobile(true);
  //   } else {
  //     setIsMobile(false);
  //   }
  // };

  // Set window dimensions on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setWindowDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      };

      // Set initial dimensions
      handleResize();

      // Listen for window resize
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  // Update `isMobile` when dimensions are updated
  useEffect(() => {
    if (windowDimensions.width < 1200) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, [windowDimensions]);

  // ------------------------------------
  // const UserDetail = useSelector((store) => store?.user); -- userReducer
  const UserDetail = useSelector((store) => store.userReducerV2);
  // console.log(UserDetail, "UserDetail294");

  const userReducerV2 = useSelector((store) => store.userReducerV2);

  const { name, contact, email } = userReducerV2.userDetails || {};
  const { userType } = UserDetail?.userDetails || {};

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;

  // ------------------------------------
  // useEffect(() => {
  //   if (profileAboutBool) {
  //     // Disable body scroll
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     // Enable body scroll
  //     document.body.style.overflow = "unset";
  //   }

  //   // Clean up on component unmount
  //   return () => {
  //     document.body.style.overflow = "unset";
  //   };
  // }, [profileAboutBool]);

  const clickOutsideOfCountryDropDownHandler = (event) => {
    if (
      countryDropDownRef.current &&
      !countryDropDownRef.current.contains(event.target)
    ) {
      setIsCountryDropDownOpen(false);
    }
  };

  useEffect(() => {}, [selectedCountry]);

  const updateDbConecction = () => {};

  useEffect(() => {
    document.addEventListener(
      "mousedown",
      clickOutsideOfCountryDropDownHandler
    );
    return () => {
      document.removeEventListener(
        "mousedown",
        clickOutsideOfCountryDropDownHandler
      );
    };
  }, []);

  const onScrollHandler = (event) => {
    if (window.scrollY > 120) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", onScrollHandler);
    return () => {
      window.removeEventListener("scroll", onScrollHandler);
    };
  }, []);
  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      setProfileAboutBool(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleCurrencyModal = () => {
    setIsCurrencyModalOpen((prev) => !prev);
  };

  const homeRouteArr = homeRoute.split("/");

  const navArr = [
    "/offers",
    "/blogs",
    "/cab-booking",
    "/cab-booking-details",
    "/booking-confirmed",
    "/booking-failed",
    "/myBookings",
    "/myprofile",
    "/travel-guide",
    "/blog",
    "/dashboard",
    "/delete_account",
    "/char-dham-yatra-car-rental-package",
    "/my-trips",
  ];
  const showNavbarHandler = () => {
    if (windowDimensions.width > 1200) {
      return true; //SHOW NAVBAR
    } else {
      if (
        homeRoute == "/" ||
        homeRoute == "/airport-cabs" ||
        homeRoute == "/outstation-cabs" ||
        homeRoute == "/outstation-roundtrip" ||
        homeRoute == "/car-rental"
      ) {
        return true; //SHOW NAVBAR
      } else {
        return false; //HIDE NAVBAR
      }
    }
  };

  const navBarDesignBasedOnCondition = () => {
    if (userType === userTypeMap.TRAVEL_AGENT) {
      return true;
    }
    return isScrolled || navArr.some((nav) => homeRoute.startsWith(nav));
  };

  const fetchCurrencyMultiplier = async (baseCurrency, selectedCurrency) => {
    try {
      if (baseCurrency === selectedCurrency) {
        return 1; // No conversion needed if currencies are the same
      }

      let url = `/global/app/v1/currency/currencyConversion/${selectedCurrency}?baseCurrency=${baseCurrency}`;

      const response = await axiosInstance.get(url);
      const { currencyConverted, data, message } = response.data;

      if (!currencyConverted || message !== "success") {
        throw new Error("Currency conversion failed");
      }

      return data; // The multiplier (e.g., 87.18 for USD to INR)
    } catch (error) {
      console.error("Error fetching currency multiplier:", error.message);
      return 1; // Fallback value
    }
  };

  // Handle currency selection and dispatch Redux actions
  const handleCurrencySelection = async (currencyItem) => {
    // console.log("Selected Currency:", currencyItem);
    // const newSelectedCurrency = Object.keys(currencyItem)[0]; // e.g., "INR"
    try {
      dispatch(showLoader());
      const newMultiplier = await fetchCurrencyMultiplier(
        baseCurrency,
        currencyItem.value
      );
      dispatch(setSelectedCurrency(currencyItem.value));
      dispatch(setMultiplier(newMultiplier));
      dispatch(setSymbol(currencyItem.symbol));
    } catch (error) {
      // Fallback: Set currency with multiplier 1 if API fails
      dispatch(setSelectedCurrency(currencyItem));
      dispatch(setMultiplier(1));
    } finally {
      dispatch(hideLoader());
    }
    setIsCurrencyModalOpen(false); // Close modal after selection
  };

  const scrollToTopSmoothly = () => {
    scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showNavbarHandler() == true && (
        <>
          <div
            className={`fixed top-0 left-0 w-full ${
              windowDimensions.width < 1200 ? "py-4" : "py-2"
            }  z-[999] ${
              navBarDesignBasedOnCondition()
                ? "bg-white shadow-[0px_1px_0px_0px_rgba(145_143_145_0.74)] stickyHeader"
                : ""
            }`}

            // className={`fixed top-0 left-0 w-full py-2 z-[999] ${
            //   isScrolled || navArr.some((nav) => homeRoute.startsWith(nav))
            //     ? "bg-white shadow-[0px_1px_0px_0px_rgba(145_143_145_0.74)] stickyHeader"
            //     : ""
            // }`}
          >
            <div
              className={`${
                windowDimensions.width < 1200 ? "w-full" : "w-[1200px]"
              }  mx-auto`}
            >
              {windowDimensions.width < 1200 && (
                <button
                  className=" absolute top-4 left-4 bg-transparent z-20 text-[28px]"
                  onClick={() => setIsSideDrawerOpen(true)}
                >
                  <MdMenu
                    className={`${
                      isScrolled ||
                      navArr.some((nav) => homeRoute.startsWith(nav)) ||
                      userType === userTypeMap.TRAVEL_AGENT
                        ? "text-[#202020]"
                        : "text-[#fff]"
                    }  `}
                  />
                </button>
              )}
              <div
                className={`flex ${
                  windowDimensions.width < 1200
                    ? "justify-center"
                    : "justify-between"
                }  items-center`}
              >
                <Link href="/">
                  <div className="cursor-pointer">
                    <img
                      src={
                        navBarDesignBasedOnCondition()
                          ? WtiBlueLogoImg.src
                          : WtiWhiteLogoImg.src
                      }
                      // src={
                      //   isScrolled ||
                      //   navArr.some((nav) => homeRoute.startsWith(nav))
                      //     ? WtiBlueLogoImg.src
                      //     : WtiWhiteLogoImg.src
                      // }
                      width={140}
                      className={`${
                        windowDimensions.width < 1200 && "h-[20px]"
                      }`}
                      alt=""
                    />
                  </div>
                </Link>

                {!(windowDimensions.width < 1200) && (
                  <>
                    {(isScrolled ||
                      navArr.some((nav) => homeRoute.startsWith(nav))) && (
                      <div className="flex gap-1 items-center border border-[#E5E5E5] rounded-[12px] bg-[#FFFFFF] px-2 py-3">
                        <button
                          className="flex items-center cursor-pointer"
                          onClick={scrollToTopSmoothly}
                        >
                          <div className="flex gap-1 items-center py-1 px-2 rounded-[8px]">
                            <span
                              className={`text-[12px] text-[#5674E2]  font-semibold leading-3`}
                            >
                              Cabs
                            </span>
                          </div>
                        </button>
                        <span className="vertical-line inline-block w-[2px] h-[20px] bg-[#DBDBDB]"></span>
                        <button
                          className="flex items-center cursor-pointer"
                          onClick={() => {
                            dispatch(showToast("Coming Soon !"));
                            setTimeout(() => {
                              dispatch(hideToast());
                            }, 2000);
                          }}
                        >
                          {/* <Link href="https://www.wticarrental.ae/" target="_blank"> */}
                          <div className="flex gap-1 items-center py-1 px-2 rounded-[8px]">
                            <span
                              className={`text-[12px] text-[#969696] font-semibold leading-3`}
                            >
                              Self Drive
                            </span>
                          </div>
                          {/* </Link> */}
                        </button>
                      </div>
                    )}
                    <div className="flex gap-4">
                      {/* change county  */}
                      <div
                        className="relative flex justify-center items-center"
                        ref={countryDropDownRef}
                      >
                        {/* select your country and currency dropdown */}
                        {isCountryDropDownOpen && (
                          <>
                            <div className="absolute top-[56px] right-0 bg-[#fff] shadow-[0px_3px_20px_12px_#0000001F] rounded-[12px] p-4 w-[320px] z-50">
                              <div className="flex flex-col gap-3 w-full">
                                <div className="w-full">
                                  <span className="flex items-center mb-2">
                                    <HiOutlineGlobe className="text-[#838383] me-1" />
                                    <span className="text-[12px] font-normal text-[#838383]">
                                      Country
                                    </span>
                                  </span>

                                  <Accordion
                                    sx={{
                                      "&.MuiAccordion-root": {
                                        borderRadius: "12px", // Apply border-radius to root element
                                        marginBottom: "16px", // Add margin for spacing between accordions
                                        borderRadius: "12px", // Rounded corners
                                        boxShadow:
                                          "0 4px 12px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

                                        "&.Mui-expanded": {
                                          borderRadius: "12px", // Keep rounded even when expanded
                                          boxShadow:
                                            "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
                                        },
                                      },
                                      "&:before": {
                                        display: "none", // This removes the underline
                                      },
                                    }}
                                  >
                                    {/* SELECTED COUNTRY START  */}
                                    <AccordionSummary
                                      expandIcon={<ExpandMoreIcon />}
                                      aria-controls="panel1-content"
                                      id="panel1-header"
                                    >
                                      <p className="flex gap-2 w-full items-center">
                                        <Image
                                          src={
                                            countries?.find(
                                              (c) => c.value === selectedCountry
                                            )?.img
                                          }
                                          width={20}
                                          height={24}
                                          alt=""
                                        />
                                        <span className="capitalize text-[#AFAFAF] text-[16px] font-bold">
                                          {selectedCountry}
                                        </span>
                                        <span className="flex justify-center items-center p-[2px] size-[14px] rounded-[50%] bg-[#26b5a9]">
                                          <IoMdCheckmark className="text-[#fff] font-semibold" />
                                        </span>
                                      </p>
                                    </AccordionSummary>
                                    {/* SELECTED COUNTRY END  */}

                                    <AccordionDetails>
                                      <div className="flex flex-col gap-2 h-[80px] ">
                                        {countries.map((item, index) => {
                                          // console.log(countries);
                                          return (
                                            <div
                                              className="flex gap-2 w-full items-center cursor-pointer "
                                              key={index}
                                              onClick={() => {
                                                console.log(
                                                  item.value,
                                                  "item.value"
                                                );
                                                setSelectedcountry(item.value);
                                                // window.location.reload();
                                              }}
                                            >
                                              <Image
                                                src={item.img}
                                                width={20}
                                                height={16}
                                                alt=""
                                              />
                                              <span className="text-[14px] font-normal text-[#595959] leading-[22px] ">
                                                {item.text}
                                              </span>
                                              {/* {item.value == selectedCountry && (
                                          <span className="flex justify-center items-center p-[2px] size-[14px] rounded-[50%] bg-[#26b5a9]">
                                            <IoMdCheckmark className="text-[#fff] font-semibold" />
                                          </span>
                                        )} */}
                                            </div>
                                          );
                                        })}
                                        <>
                                          <div
                                            className="flex gap-2 w-full items-center cursor-pointer "
                                            onClick={() =>
                                              window.open(
                                                `https://www.wticarrental.ae/`,
                                                "_blank",
                                                "noopener,noreferrer"
                                              )
                                            }
                                          >
                                            <Image
                                              src={UAE.src}
                                              width={20}
                                              height={16}
                                              alt=""
                                            />
                                            <span className="text-[14px] font-normal text-[#595959] leading-[22px] ">
                                              UAE
                                            </span>
                                          </div>
                                        </>
                                      </div>
                                    </AccordionDetails>
                                  </Accordion>
                                </div>

                                <div className="w-full">
                                  <span className="flex items-center">
                                    <FaLanguage className="text-[#838383] me-1" />
                                    <span className="text-[12px] font-normal text-[#838383]">
                                      Language
                                    </span>
                                  </span>
                                  <div className="flex flex-col w-full mt-3   border-[#E4E4E4]">
                                    <div className="mb-2">
                                      <button className="bg-transparent text-left px-3 py-1 border border-[] text-[#333333] text-[16px] font-normal w-full rounded-[8px]">
                                        English
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/*============== IN */}
                      {/* <div className="relative flex justify-center items-center pr-3">
                        <div
                          className=" cursor-pointer flex gap-2 items-center py-0 px-0 rounded-[4px]"
                        >
                          <div
                            className={`flex gap-1 items-center p-2 rounded-[4px] hover:bg-[#f4f4f414] ${
                              navBarDesignBasedOnCondition()
                                ? "text-[#464646]"
                                : "text-[#fff]"
                            }  text-[12px] bg-[#FFFFFF21] backdrop-blur-[8px]`}
                          >
                            {homeRoute.startsWith("/cab-booking-details") ? (
                              <></>
                            ) : (
                              <>
                                <button className="w-[24px] h-[24px]">
                                  <span
                                    className="font-bold text-[16px]"
                                    onClick={() =>
                                      setIsCurrencyModalOpen(
                                        !isCurrencyModalOpen
                                      )
                                    }
                                  >
                                    {selectedCurrency} sd
                                  </span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div> */}

                      <React.Fragment>
                        <CorporateB2bBtn
                          isScrolled={isScrolled}
                          navBarDesignBasedOnCondition={
                            navBarDesignBasedOnCondition
                          }
                          isTravelAgent={isTravelAgent}
                        />
                        <FleetProBtn
                          isScrolled={isScrolled}
                          navBarDesignBasedOnCondition={
                            navBarDesignBasedOnCondition
                          }
                          isTravelAgent={isTravelAgent}
                        />
                        <ChooseCurrenyBtn
                          isScrolled={isScrolled}
                          setIsCurrencyModalOpen={setIsCurrencyModalOpen}
                          navBarDesignBasedOnCondition={
                            navBarDesignBasedOnCondition
                          }
                          isTravelAgent={isTravelAgent}
                          isCurrencyModalOpen={isCurrencyModalOpen}
                          selectedCurrency={selectedCurrency}
                        />
                      </React.Fragment>
                      {/*============== IN */}
                      <>
                        <>
                          {UserDetail?.userExist == false ? (
                            <div
                              className="cursor-pointer flex gap-1 items-center py-1 px-3 rounded-[8px] bg-[#78AEFF] backdrop-blur-[8px]"
                              onClick={() => handleOpen()}
                            >
                              <div className="flex gap-1 items-center text-[#fff] text-[14px] cursor-pointer">
                                <span className="cursor-pointer">
                                  Login or Create Account
                                </span>
                              </div>
                              <img src={DropDownArrowImg.src} alt="" />
                            </div>
                          ) : (
                            <div className="cursor-pointer flex gap-2 items-center py-1 px-3 rounded-[8px] bg-[#FFFFFF21] backdrop-blur-[8px] relative">
                              <button
                                onClick={() =>
                                  setProfileAboutBool(!profileAboutBool)
                                }
                              >
                                <NavProfile
                                  isScrolled={isScrolled}
                                  // isScrolled={
                                  //   isScrolled ||
                                  //   (homeRoute != "/" &&
                                  //     homeRoute != "/airport")
                                  // }
                                  UserDetail={UserDetail}
                                />
                              </button>
                              {profileAboutBool && (
                                <div
                                  ref={modalRef}
                                  className="absolute top-16 right-0 w-64 z-50 bg-white shadow-2xl rounded-xl"
                                >
                                  <MiniAboutProfile
                                    setProfileAboutBool={setProfileAboutBool}
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      </>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <ModalWrapper open={loginState} onClose={() => handleClose()}>
            <Box
              sx={style}
              className={`border-none outline-none ${
                windowDimensions.width < 1200 ? "w-full" : ""
              }  rounded-[22px] overflow-hidden`}
            >
              <div className="rounded-[20px] px-4">
                {windowDimensions.width < 1200 ? (
                  <LoginMobile onCloseModal={handleClose} />
                ) : (
                  <Login isMobile={isMobile} onCloseModal={handleClose} />
                )}
              </div>
            </Box>
          </ModalWrapper>

          {/* ON MOBILE */}
          <Drawer
            open={isSideDrawerOpen}
            onClose={() => setIsSideDrawerOpen(false)}
            direction="left"
            className="bg-[#EDEDF3]"
            size={316}
            zIndex={999}
          >
            <div className="flex flex-col gap-3 p-4 w-full h-full bg-[#EDEDF3] overflow-y-scroll">
              <>
                {UserDetail?.userExist == false ? (
                  <>
                    <div
                      className="flex gap-2 bg-white rounded-[12px] px-2 py-4"
                      onClick={() => {
                        setIsSideDrawerOpen(false);
                        handleOpen();
                      }}
                    >
                      <FaUserCircle className="text-[32px]" />
                      <div className="flex flex-col">
                        <span className="text-[16px] text-[#EE5901] font-medium">
                          Login/Register
                        </span>
                        <span className="text-[#727272] text-[14px] leading-[14px] font-normal">
                          Login for best deals & offers
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex gap-2 bg-white rounded-[12px] px-2 py-4">
                    <div className="flex justify-center items-center size-[56px]">
                      <span className="rounded-full p-2 h-8 w-8 bg-orange-600 flex items-center justify-center text-white font-semibold">
                        {name && String(name)[0]}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0">
                      <span className="text-[16px] text-[#727272] font-medium">
                        {name}
                      </span>
                      <span className="text-[12px] text-[#727272] font-medium">
                        {contact}
                      </span>
                      <span className="text-[12px] text-[#727272] font-medium ">
                        {email}
                      </span>
                    </div>
                  </div>
                )}
              </>
              {/* <div
              className="flex gap-2 bg-white rounded-[12px] px-2 py-4"
              onClick={() => {
                setIsSideDrawerOpen(false);
                handleOpen();
              }}
            >
              <div className="flex justify-center items-center size-[56px] ">
                {UserDetail?.userExist == false ? (
                  <FaUserCircle className="text-[32px]" />
                ) : (
                  <span className="rounded-full p-2 h-8 w-8 bg-orange-600 flex items-center justify-center text-white font-semibold">
                    {String(UserDetail.fields.name)[0]}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-0">
                {UserDetail?.userExist == false ? (
                  <>
                    <span className="text-[16px] text-[#EE5901] font-medium">
                      Login/Register
                    </span>
                    <span className="text-[#727272] text-[14px] leading-[14px] font-normal">
                      Login for best deals & offers
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[16px] text-[#727272] font-medium">
                      {UserDetail.fields.name}
                    </span>
                    <span className="text-[12px] text-[#727272] font-medium">
                      {UserDetail.fields.number}
                    </span>
                    <span className="text-[12px] text-[#727272] font-medium ">
                      {UserDetail.fields.email}
                    </span>
                  </>
                )}
              </div>
            </div> */}
              {userType != "TA" && (
                <>
                  {UserDetail?.userExist == true && (
                    <Link
                      className=""
                      href="/myBookings"
                      onClick={() => {
                        setIsSideDrawerOpen(false);
                      }}
                    >
                      <div className="flex gap-2 bg-white rounded-[12px] px-2 py-4">
                        <div className="flex justify-center items-center size-[36px]">
                          <GrDocumentText className="text-[20px] font-semibold text-[#A5A5A5]" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[14px] text-[#3F3F3F] font-semibold">
                            View, Manage Bookings
                          </span>
                          <span className="text-[#727272] text-[12px] leading-[14px] font-medium">
                            View, Manage Bookings
                          </span>
                        </div>
                      </div>
                    </Link>
                  )}
                </>
              )}

              <div className="flex gap-2 bg-white rounded-[12px] px-2 py-4">
                <div className="flex justify-center items-center size-[36px]">
                  {/* <SiGoogletranslate className="text-[20px] font-semibold text-[#A5A5A5]" /> */}
                  <Image
                    src={FlagLogoImg}
                    className="text-[20px] font-semibold text-[#A5A5A5]"
                    alt=""
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#3F3F3F] font-semibold">
                    Country
                  </span>
                  <span className="text-[#727272] text-[12px] leading-[14px] font-medium">
                    India
                  </span>
                </div>
              </div>
              <div
                className="flex gap-2 bg-white rounded-[12px] px-2 py-4"
                onClick={() => setIsCurrencyModalOpen(!isCurrencyModalOpen)}
              >
                <div className="flex justify-center items-center size-[36px]">
                  <GrCurrency className="text-[20px] font-semibold text-[#A5A5A5]" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#3F3F3F] font-semibold">
                    Currency
                  </span>
                  <span className="text-[#727272] text-[12px] leading-[14px] font-medium">
                    {/* INR */}
                    {selectedCurrency}
                  </span>
                </div>
              </div>
              <div
                className="flex gap-2 bg-white rounded-[12px] px-2 py-4"
                onClick={() => route.push("/workplace-commute")}
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#3F3F3F] font-semibold">
                    Corporate
                  </span>
                  <span className="text-[#727272] text-[12px] leading-[14px] font-medium">
                    {/* INR */}
                    {/* {selectedCurrency} */}
                  </span>
                </div>
              </div>
              <div
                className="flex gap-2 bg-white rounded-[12px] px-2 py-4"
                onClick={() => {}}
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#3F3F3F] font-semibold">
                    Help Center
                  </span>
                  <span className="text-[#727272] text-[12px] leading-[14px] font-medium">
                    {/* INR */}
                    {/* {selectedCurrency} */}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 bg-white rounded-[12px] px-2 py-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#3F3F3F] font-semibold">
                    Follow Us
                  </span>
                  <div className="flex gap-2">
                    {socialMediaArr.map((item, index) => {
                      return (
                        <Link href={item.link} key={index}>
                          <Image
                            src={item.img}
                            alt="image"
                            className="size-[32px]"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {UserDetail?.userExist == true && (
                <div
                  className="flex items-center gap-2 bg-white rounded-[12px] px-2 py-4 cursor-pointer w-full"
                  onClick={() => {
                    dispatch(logout());
                    // dispatch(
                    //   addUserDetails({
                    //     userObjId: null,
                    //     userId: "",
                    //     userType: userTypeMap.NORMAL,
                    //   })
                    // );

                    setIsSideDrawerOpen(false);
                  }}
                >
                  <div className="flex justify-center items-center size-[36px]">
                    <LogoutIcon className="text-[20px] font-semibold text-[#A5A5A5]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] text-[#3F3F3F] font-semibold">
                      Logout
                    </span>
                  </div>
                </div>
              )}
            </div>
          </Drawer>
        </>
      )}

      <CurrencyOptionModal
        currencies={allCurrency}
        selectCurrencyHandler={handleCurrencySelection}
        open={isCurrencyModalOpen}
        onClose={() => setIsCurrencyModalOpen(false)}
        baseCurrency={baseCurrency} // Pass baseCurrency from Redux
      />
    </>
  );
};

export default Navbar;
