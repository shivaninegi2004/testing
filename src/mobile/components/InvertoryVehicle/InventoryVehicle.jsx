import { baseUrl } from "@/baseUrl";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import {
  getFakePriceWithPercent,
  getPercentAmount,
  getPriceWithPercent,
  getSumOfInclusions,
} from "@/utils/util";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { BsFillTagsFill, BsFuelPump } from "react-icons/bs";
import { FaCar, FaHandshakeSimple, FaPlus } from "react-icons/fa6";
import { IoStar } from "react-icons/io5";
import {
  MdAirlineSeatReclineExtra,
  MdOutlineCurrencyRupee,
} from "react-icons/md";
import BagIcon from "@/assets/image/bag_icon.svg";
import { useDispatch, useSelector } from "react-redux";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";

const InventoryVehicle = (props) => {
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

  //   {
  //     "title": "Delhi Airport Pickup",
  //     "description": "Get 10% OFF on Delhi Airport Pickup",
  //     "discountType": "PERCENTAGE",
  //     "discountPercentage": 10,
  //     "offerCode": "AIRPORT10",
  //     "offerId": "6745af9cd059816fd250bc75"
  // }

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

  const params = useParams();

  const searchQuery = JSON.parse(decodeURIComponent(params?.searchQuery));

  const { currentTripCode, previousTripCode } = props.searchQueryData;

  const charges = fare_details?.extra_charges || {};

  const { vehicle_icons } = amenities?.features || {};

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

      // sq_id: sku_id,
      // search_tags: search_tags,
      // one_way_distance: one_way_distance,
      // is_instant_search: is_instant_search,
      // stopovers: stopovers,
      // stopDistanceAndDuration: stopDistanceAndDuration,
      // mandatory_inclusions: mandatory_inclusions,
      // previousTripCode: previousTripCode,
      // currentTripCode: props.tripCode,
      // search_id: search_id,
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
    <div className="flex flex-col gap-2 p-3 pt-6 rounded-[12px] bg-white shadow-[0px_4px_12px_0px_#0000001F]">
      <div className="flex justify-between">
        <div className="w-[32%] border-e pe-2 border-[#F0F0F0]">
          <div className="flex flex-col pt-6 gap-2 relative">
            {/* <div className="top-0 z-[60]">
              <span className="flex gap-2 items-center bg-[#fff] rounded-[4px] border-[2px] border-[#e8c827] relative z-50 px-4 py-[4px]">
                <BsFillTagsFill className="text-[14px] text-[#e8c827]" />
                <span className="text-[#e8c827] whitespace-nowrap text-[10px] font-normal">
                  Best Value
                </span>
              </span>
            </div> */}
            <div className="absolute top-0 z-[60] ">
              <span className="flex gap-2 items-center bg-[#00E262] rounded-[50px] relative z-50 px-2 py-[2px]">
                <BsFillTagsFill className="text-[14px] text-[#fff]" />
                <span className="text-[#fff] text-[12px] whitespace-nowrap font-normal">
                  {/* Best Value */}
                  {rating?.tag}
                </span>
              </span>
              <span className="h-full w-full rounded-[30px] bg-[#99f3c0] absolute top-0 left-0 rotate-[352deg]"></span>
            </div>
            <img
              src={
                // carImage[type]
                //   ? baseUrl?.baseUrl + carImage[type]
                //   : CarImage.src

                baseUrl?.baseUrl + makeCarIMageUrl(carImage)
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
            <div className="bg-[#F3F3F3] mt-2 rounded-[12px] py-1 flex justify-center w-[90%] mx-auto">
              <span className="text-wrap text-center text-[12px] leading-[16px] text-[#A3A3A3] font-normal capitalize">
                {type}
              </span>
            </div>
          </div>
        </div>
        <div className="w-[67%]">
          <div className="flex flex-col gap-2 w-[92%] mx-auto">
            <div className="flex flex-col gap-0">
              <h2 className="text-[#373737] text-[20px] font-bold leading-[24px] capitalize">
                {carTagLine}
              </h2>
              <span className="flex gap-1 items-center">
                <IoStar className="text-[#fec200] text-[16px]" />{" "}
                <span className="text-[#373737] text-[14px] font-medium leading-[24px] whitespace-nowrap">
                  {/* {4} star ratings */}
                  {rating.ratePoints} star ratings
                </span>
              </span>
            </div>
            <div className="flex flex-nowrap gap-1">
              <div className="flex items-center gap-1 ">
                {/* <img src={SeatIcon.src} className="w-[20px]" alt="" /> */}
                <MdAirlineSeatReclineExtra className="text-[#767676]" />
                <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                  {seats} Seater
                  {/* {3} Seater */}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-1 h-[14px] w-[1px]"></span>
              </div>
              <div className="flex items-center gap-1 ">
                <img src={BagIcon.src} className="w-[20px]" alt="" />
                <span className="text-[#767676] capitalize text-[14px] whitespace-nowrap font-normal">
                  {luggageCapacity.toLowerCase()}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-1 h-[14px] w-[1px]"></span>
              </div>
            </div>

            <div className="w-full h-[1px] bg-[#F0F0F0]"></div>

            <div className="flex flex-wrap gap-3 pb-2">
              {amenities.features.vehicle.map((tag, index) => {
                return (
                  <div
                    className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]"
                    key={index}
                  >
                    {/* <FaHandshakeSimple className="text-[#6A6A6A]" /> */}
                    <img src={baseUrl.baseUrl + vehicle_icons[index]} alt="" />
                    <span className="text-[#6A6A6A] capitalize text-[12px] font-normal">
                      {/* Meet & greet */}
                      {tag.toLowerCase()}
                    </span>
                  </div>
                );
              })}

              <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
                <BsFuelPump className="text-[#6A6A6A]" />
                <span className="text-[#6A6A6A] text-[14px] font-normal capitalize">
                  {/* Meet & greet included */}
                  {combustion_type.toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center  border-t border-[#F0F0F0] pt-3">
        <button
          className={` ${
            userType == userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
          }  min-w-36 py-3 px-4 rounded-[12px] text-white font-semibold text-[14px]`}
          onClick={() => navigateToSelectedCar()}
        >
          Book Now
        </button>
        <div className="flex flex-col items-end">
          <button className="text-[#fff] bg-gradient-to-r from-[#6420AA] to-[#FF3EA5] text-[14px] font-bold rounded-[4px] py-[2px] px-2">
            {fakePercentageOff == null || fakePercentageOff == undefined
              ? "20% off"
              : `${fakePercentageOff}% off`}
          </button>
          <span className="flex items-center">
            <span className="flex items-center text-[#7878FF] text-[14px] font-normal line-through">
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
                </span>
              ) : (
                <span>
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
            <span className="flex items-center text-[#131313] text-[20px] leading-[32px] font-bold">
              {/* <MdOutlineCurrencyRupee />{" "} */}
              <span>
                <CurrencyConverter value={fare_details.base_fare} />
              </span>
            </span>
          </span>
          <span className="items-center flex-nowrap text-[#979797] flex">
            <FaPlus className="text-[14px]" />
            <span className="flex items-center text-[14px] font-semibold">
              {/* <MdOutlineCurrencyRupee className="text-[14px]" /> */}
              <span className="whitespace-nowrap">
                {/* {getPercentAmount(fare_details.base_fare, 5) +
                  getSumOfInclusions(includedCharges)} */}
                <CurrencyConverter
                  value={
                    getPercentAmount(fare_details.base_fare, 5) +
                    getSumOfInclusions(includedCharges)
                  }
                />
                (taxes & charges)
              </span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default InventoryVehicle;
