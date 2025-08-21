import React from "react";
import {
  BsCurrencyDollar,
  BsFillTagsFill,
  BsFuelPump,
  BsHandbag,
} from "react-icons/bs";
import {
  MdLuggage,
  MdOutlineAirlineSeatReclineNormal,
  MdOutlineCurrencyRupee,
} from "react-icons/md";
import { FaBoxTissue } from "react-icons/fa6";
import { IoStar } from "react-icons/io5";
import { FaCar } from "react-icons/fa";
// import SeatIcon from "../../../../assets/image/seater_icon.svg";
// import BagIcon from "../../../../assets/image/bag_icon.svg";
import { FaPumpSoap, FaSprayCan } from "react-icons/fa"; // Example icons
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { useSelect } from "@mui/base";
import FreeCancellationTag from "./FreeCancellationTag";
import { Tooltip } from "@mui/material";

// Define the mapping of extras to their respective icons
export const extraIcons = {
  tissue: <FaBoxTissue className="text-[#6A6A6A]" />, // Tissue iconz
  sanitizer: <FaPumpSoap className="text-[#6A6A6A]" />, // Sanitizer icon
  "car freshner": <FaSprayCan className="text-[#6A6A6A]" />, // Car Freshener icon
};

const CarCardGlobal = ({ item, tripTypeDetailsGlobal }) => {
  const route = useRouter();
  const dispatch = useDispatch();

  // Data from props

  const { tripCode } = useSelector((store) => store.cabsSliceReducer);

  const tripdata = item[0];
  const { totalDistance, pickupDateTime, dropDateTime } = tripdata;

  const fareBreakdown = item[1];
  const carDetails = item[2];

  // Calculated values
  const baseFare = fareBreakdown.baseFare;
  const totalFare = tripdata.totalFare;
  const includedCharges =
    fareBreakdown.airportPickCharge + fareBreakdown.congestionCharge;
  const fakePercentageOff = 20;
  const strikethroughPrice = parseFloat(
    totalFare / (1 - fakePercentageOff / 100)
  );

  const navigateToSelectedCar = () => {
    // console.log(props, "carDetail param");

    dispatch(showLoader());
    const selectedCarQuery = {
      isGlobal: true,
      country: carDetails.countryName,
      routeInventoryId: fareBreakdown._id,
      vehicleId: carDetails._id, // null for india or ""
      trip_type: "",
      pickUpDateTime: pickupDateTime, // in utc
      dropDateTime: dropDateTime, //in utc
      totalKilometers: totalDistance,
      trip_type_details: {},
      package_id: "",
      source: {},
      destination: {},
      tripCode: tripCode,
      tripTypeDetails: tripTypeDetailsGlobal,
      tripCode: tripCode,
    };

    route.push(`/cab-booking-details/${JSON.stringify(selectedCarQuery)}`);
  };

  return (
    <div className="w-full shadow-[0px_3px_12px_0px_#0000001F] bg-white rounded-[12px] p-5 mt-6">
      <div className="flex justify-between w-full">
        <div className="w-[32%] relative border-e border-[#f0f0f0] pe-6">
          {/* <div className="absolute top-0 z-[60]">
            <span className="flex gap-2 items-center bg-[#fff] rounded-[4px] border-[2px] border-[#e8c827] relative z-50 px-4 py-[2px]">
              <BsFillTagsFill className="text-[14px] text-[#e8c827]" />
              <span className="text-[#e8c827] text-[14px] font-normal">
                Best Value
              </span>
            </span>
          </div> */}
          <div className="relative pt-6">
            <img
              src={carDetails.vehicleImageLink}
              alt="Vehicle"
              className="w-full h-auto"
            />
          </div>
          <div className=" rounded-[12px] py-1 flex justify-center w-[100%]">
            <span className="text-left text-[14px] capitalize text-[#A3A3A3] font-[500]">
              {carDetails.carCategoryName}
            </span>
          </div>
        </div>

        <div className="w-[44%]">
          <div className="flex flex-col gap-4 w-[92%] mx-auto">
            <div className="flex flex-col gap-1">
              <h2 className="text-[#373737] text-[24px] font-bold capitalize">
                {carDetails.title}
              </h2>
              <span className="flex gap-1 items-center">
                <span>{carDetails.rating}</span>
                <IoStar className="text-[#fec200] text-[16px]" />
                <span className="text-[#373737] text-[16px] font-medium">
                  {carDetails.reviews} Reviews
                  {/* {carDetails?.rating} Reviews */}
                </span>
              </span>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Tooltip
                title={<LuggageToolTip message={carDetails.checkinTooltip} />}
                placement="top"
                arrow
              >
                <div className="flex flex-nowrap items-center gap-1">
                  {/* <img src={BagIcon.src} alt="" /> */}
                  <MdLuggage className="text-[#767676] text-[14px]" />
                  <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                    {carDetails.checkinLuggageCapacity} Check-in Luggage
                  </span>
                </div>
              </Tooltip>
              <Tooltip
                title={<LuggageToolTip message={carDetails.cabinTooltip} />}
                placement="top"
                arrow
              >
                <div className="flex flex-nowrap items-center gap-1">
                  {/* <img src={BagIcon.src} alt="" /> */}
                  <BsHandbag className="text-[#767676] text-[14px]" />
                  <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                    {carDetails.cabinLuggageCapacity} Cabin Luggage
                  </span>
                </div>
              </Tooltip>
              <br />

              <div className="flex items-center gap-1">
                {/* <img src={SeatIcon.src} alt="" /> */}
                <MdOutlineAirlineSeatReclineNormal className="text-[#767676] text-[20px]" />
                <span className="text-[#767676] text-[14px] font-normal whitespace-nowrap">
                  {carDetails.passengerCapacity} Passenger
                </span>
                {/* <span className="bg-[#E5E5E5] ms-2 h-full w-[1px]" /> */}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 py-2">
              <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
                <BsFuelPump className="text-[#6A6A6A] text-[12px] " />
                <span className="text-[#6A6A6A] text-[12px] font-normal capitalize">
                  {carDetails.fuelType}
                </span>
              </div>
              {/* {carDetails.extras.map((extra, index) => (
                
                <div className="flex items-center gap-1 py-2 px-4 rounded-[4px] bg-[#F0F0FF]">
                  <BsFuelPump className="text-[#6A6A6A]" />
                  <span className="text-[#6A6A6A] text-[14px]">
                    {extra.toUpperCase()}
                  </span>
                </div>
                ))} */}
              {carDetails.extras.map((extra, index) => {
                const formattedExtra = extra.toLowerCase(); // Normalize keys
                return (
                  <div
                    key={index}
                    className="flex items-center gap-1 px-4 rounded-[4px] bg-[#F0F0FF]"
                  >
                    {extraIcons[formattedExtra] || (
                      <BsFuelPump className="text-[#6A6A6A] text-[12px] " />
                    )}
                    <span className="text-[#6A6A6A] text-[12px] font-normal capitalize">
                      {extra}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="w-[25%] relative ps-6">
          <div className="flex flex-col items-end gap-2 h-full">
            <div className="flex flex-col items-end">
              <div className="flex flex-col gap-2 items-end">
                <button className="bg-gradient-to-r from-[#6420AA] to-[#FF3EA5] text-white text-[14px] rounded-[4px] py-[2px] px-2">
                  {fakePercentageOff}% off
                </button>
                <span className="flex items-center ">
                  <span className="flex items-center text-[#7878FF] text-[14px] line-through">
                    <CurrencyConverter value={strikethroughPrice.toFixed(2)} />

                    {/* {strikethroughPrice.toFixed(2)} */}
                  </span>
                  <span className="flex items-center text-[#131313] text-[28px] leading-[32px] font-bold">
                    {/* <MdOutlineCurrencyRupee /> */}
                    {/* <span className="text-[20px] font-bold inline-block mx-1">
                    USD
                  </span> */}
                    <CurrencyConverter value={totalFare} />
                  </span>
                </span>
                <div className="">
                  <FreeCancellationTag />
                </div>
              </div>
            </div>
            <span className="items-center justify-between text-[#979797] flex ">
              <span className="flex items-center text-[14px] font-medium">
                <span>All inclusive</span>
              </span>
            </span>
            <button
              className={`${"primary_gradient_color"}  py-3 px-4 rounded-[12px] text-white font-medium text-[14px] w-full`}
              onClick={() => navigateToSelectedCar()}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCardGlobal;

const LuggageToolTip = ({ message }) => {
  return (
    <>
      <span>{message}</span>
    </>
  );
};
