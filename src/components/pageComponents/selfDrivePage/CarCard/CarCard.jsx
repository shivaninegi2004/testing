import React from "react";
import CarImage from "../../../../assets/image/car_img.svg";
import { BsFillTagsFill, BsFuelPump } from "react-icons/bs";

import { MdOutlineCurrencyRupee } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { IoStar } from "react-icons/io5";
import { FaHandshakeSimple } from "react-icons/fa6";
import { FaCar } from "react-icons/fa";
import SeatIcon from "../../../../assets/image/seater_icon.svg";
import BagIcon from "../../../../assets/image/bag_icon.svg";
import {
  getFakePriceWithPercent,
  getPercentAmount,
  getPriceWithPercent,
  getSumOfExtraCharges,
  getSumOfInclusions,
} from "@/utils/util";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import { baseUrl } from "@/baseUrl";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import FreeCancellationTag from "@/app/cab-booking/[searchQuery]/FreeCancellationTag";

const CarCard = (props) => {
  const route = useRouter();
  const dispatch = useDispatch();

  const { tripCode } = useSelector((state) => state.cabsSliceReducer);

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const { carImage, offerAppliedObject } = props;
  const {
    source,
    destination,
    end_time,
    start_time,
    is_instant_search,
    mandatory_inclusions,
    one_way_distance,
    search_tags,
    stopDistanceAndDuration,
    stopovers,
    trip_type,
    trip_type_details,
    search_id,
    package_id,
    distance_booked,
  } = props.searchQueryData;

  const params = useParams();

  const searchQuery = JSON.parse(decodeURIComponent(params?.searchQuery));

  const { applicable, message, offerDetails } = offerAppliedObject;

  const {
    title,
    description,
    discountType,
    discountPercentage,
    offerCode,
    offerId,
  } = offerDetails || {};
  const {
    sku_id,
    type,
    model,
    combustion_type,
    seats,
    luggageCapacity,
    extrasIdArray,
    rating,
    carTagLine,
    fare_details,
    amenities,
    fakePercentageOff,
    route_id,
  } = props.carDetail;

  const charges = fare_details?.extra_charges || {};

  const { vehicle_icons } = amenities.features || {};

  const includedCharges = [];
  const excludedCharges = [];

  Object.keys(charges).forEach((key) => {
    const charge = charges[key];

    if (charge.is_included_in_base_fare || charge.is_included_in_grand_total) {
      includedCharges.push({ type: key, ...charge });
    } else {
      excludedCharges.push({ type: key, ...charge });
    }
  });

  const navigateToSelectedCar = () => {
    dispatch(showLoader());
    const selectedCarQuery = {
      country: searchQuery.countryName,
      routeInventoryId: route_id,
      vehicleId: searchQuery.countryName.toLowerCase() == "india" && null, // null for india or ""
      trip_type: trip_type,
      pickUpDateTime: start_time, // in utc
      dropDateTime: end_time, //in utc
      totalKilometers: distance_booked,
      trip_type_details: trip_type_details,
      package_id: package_id,
      source: source,
      destination: destination,
      tripCode: tripCode,
    };
    if (tripCode == searchEngineMap.HOURLY_RENTAl) {
      selectedCarQuery.totalKilometers = package_id.split("_")[1] || 0;
    }

    route.push(`/cab-booking-details/${JSON.stringify(selectedCarQuery)}`);

    // route.push({
    //   pathname: "http://localhost:3000/tripreview",
    //   query: {
    //     selectedCarQuery: selectedCarQuery,
    //   },
    // });
  };
  const makeCarIMageUrl = (carImage) => {
    for (let i = 0; i < carImage.length; i++) {
      if (
        carImage[i].category.toLowerCase().replace(/\s+/g, "") ==
          type.toLowerCase().replace(/\s+/g, "") &&
        carImage[i].carName.toLowerCase().replace(/\s+/g, "") ==
          model.toLowerCase().replace(/\s+/g, "")
      ) {
        return carImage[i]["imageUrl"];
      }
    }
    for (let i = 0; i < carImage.length; i++) {
      if (carImage[i].category.toLowerCase().replace(/\s+/g, "") == "unknown") {
        return carImage[i]["imageUrl"];
      }
    }
  };

  return (
    <div className="w-full shadow-[0px_3px_12px_0px_#0000001F] bg-white rounded-[12px] p-5 mt-6">
      <div className="flex justify-between w-full">
        <div className="w-[32%] relative border-e border-[#f0f0f0] pe-6">
          {/* <div className="absolute top-0 z-[60] ">
            <span className="flex gap-2 items-center bg-[#fff] rounded-[4px] border-[2px] border-[#e8c827] relative z-50 px-4 py-[2px]">
              <BsFillTagsFill className="text-[14px] text-[#e8c827]" />
              <span className="text-[#e8c827] text-[14px] font-normal whitespace-nowrap">
                {rating?.tag}
              </span>
            </span>
          </div> */}
          <div className="relative pt-6">
            <img
              src={
                // carImage[type]
                //   ? baseUrl?.baseUrl + carImage[type]
                //   : CarImage.src

                baseUrl?.baseUrl + makeCarIMageUrl(carImage)

                // baseUrl?.baseUrl +
                // carImage.find(
                //   (item) =>
                //     item.category.toLowerCase().replace(/\s+/g, "") ==
                //       type.toLowerCase().replace(/\s+/g, "") &&
                //     item.carName.toLowerCase().replace(/\s+/g, "") ==
                //       model.toLowerCase().replace(/\s+/g, "")
                // )["imageUrl"]
              }
              alt=""
            />
          </div>
          <div className="bg-[#F3F3F3] rounded-[12px] py-1 flex justify-center w-[90%] mx-auto">
            <span className="text-wrap text-center capitalize text-[#A3A3A3] font-normal leading-[20px]">
              {/* Hyundai i10, Suzuki Swift */}
              {type.toLowerCase()}
            </span>
          </div>
        </div>
        <div className="w-[44%]">
          <div className="flex flex-col gap-4 w-[92%] mx-auto">
            <div className="flex flex-col gap-1">
              <h2
                className={`${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "text-[#0092FF]"
                    : "text-[#373737]"
                } text-[24px] font-bold leading-[24px] capitalize`}
              >
                {carTagLine}
              </h2>
              <span className="flex gap-1 items-center">
                <IoStar className="text-[#fec200] text-[16px]" />{" "}
                <span className="text-[#373737] text-[16px] font-medium leading-[24px] whitespace-nowrap">
                  {rating.ratePoints} star ratings
                </span>
              </span>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-1 ">
                {/* <FaCar className="text-[#767676] text-[20px]" /> */}
                <img src={SeatIcon.src} alt="" />
                <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                  {seats} Seater
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div>
              <div className="flex items-center gap-1 ">
                {/* <FaCar className="text-[#767676] text-[20px]" /> */}
                <img src={BagIcon.src} alt="" />
                <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                  {luggageCapacity}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 py-2">
              {amenities.features.vehicle.map((tag, index) => {
                return (
                  <div
                    className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]"
                    key={index}
                  >
                    {/* <FaHandshakeSimple className="text-[#6A6A6A]" /> */}
                    <img src={baseUrl.baseUrl + vehicle_icons[index]} alt="" />
                    <span className="text-[#6A6A6A] text-[12px] font-normal capitalize">
                      {/* Meet & greet included */}
                      {tag.toLowerCase()}
                    </span>
                  </div>
                );
              })}

              <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
                {/* <FaHandshakeSimple className="text-[#6A6A6A]" /> */}
                <BsFuelPump className="text-[#6A6A6A]" />
                <span className="text-[#6A6A6A] text-[14px]   font-normal capitalize">
                  {/* Meet & greet included */}
                  {combustion_type.toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[25%] relative ps-6">
          <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col items-end pt-3">
              <button
                className={`text-[#fff] ${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "bg-[#00CD15]"
                    : "bg-gradient-to-r from-[#6420AA] to-[#FF3EA5] "
                } text-[14px] font-normal rounded-[4px] py-[2px] px-2 mb-2`}
              >
                {/* 20% off   */}

                {fakePercentageOff == null || fakePercentageOff == undefined
                  ? "20% off"
                  : `${fakePercentageOff}% off`}
              </button>
              <span className="flex items-center mb-1">
                <span
                  className={`flex items-center ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "text-[#FF5900]"
                      : "text-[#7878FF]"
                  } text-[14px] font-normal line-through`}
                >
                  {/* <MdOutlineCurrencyRupee /> */}
                  {/* {fare_details.fakePercentageOff == null
                    ? getPriceWithPercent(fare_details.base_fare, 20)
                    : getPriceWithPercent(
                        fare_details.base_fare,
                        parseInt(fare_details.fakePercentageOff)
                      )} */}

                  {applicable == true ? (
                    <span>
                      <CurrencyConverter
                        value={
                          fare_details.base_fare + fare_details.seller_discount
                        }
                      />
                      {/* {fare_details.base_fare + fare_details.seller_discount} */}
                    </span>
                  ) : (
                    <span>
                      {/* {fare_details.fakePercentageOff == null
                        ? getPriceWithPercent(fare_details.base_fare, 20)
                        : getPriceWithPercent(
                            fare_details.base_fare,
                            parseInt(fare_details.fakePercentageOff)
                          )} */}

                      {fakePercentageOff == null ||
                      fakePercentageOff == undefined ? (
                        <CurrencyConverter
                          value={getFakePriceWithPercent(
                            fare_details.base_fare,
                            20
                          ).toFixed(2)}
                        />
                      ) : (
                        <CurrencyConverter
                          value={getFakePriceWithPercent(
                            fare_details.base_fare,
                            parseInt(fakePercentageOff)
                          ).toFixed(2)}
                        />
                      )}
                    </span>
                  )}
                </span>
                <span className="flex items-center text-[#131313] text-[28px] leading-[32px] font-bold">
                  {/* <MdOutlineCurrencyRupee />{" "} */}
                  <span>
                    {/* 2,999  */}
                    <CurrencyConverter value={fare_details.base_fare} />
                  </span>
                </span>
              </span>
              <span className="flex items-center text-[#979797]">
                <FaPlus className="text-[14px]" />
                <span className="flex items-center text-[14px] font-medium">
                  {/* <MdOutlineCurrencyRupee className="text-[14px]" /> */}
                  {/* 399 (taxes & charges) */}
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    {" "}
                    {/* {getSumOfExtraCharges(extrasIdArray)} */}
                    
                    (taxes & charges)
                  </span>
                </span>
              </span>
              <div className="mb-2">
                <FreeCancellationTag />
              </div>
            </div>
            <button
              className={`${
                userType === userTypeMap.TRAVEL_AGENT
                  ? "primary_gradient_color_travel_agent"
                  : "primary_gradient_color"
              }  py-3 px-4 rounded-[12px] text-white font-medium text-[14px] w-full`}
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

export default CarCard;
