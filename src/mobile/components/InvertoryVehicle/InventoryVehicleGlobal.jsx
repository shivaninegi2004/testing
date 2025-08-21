import { extraIcons } from "@/app/cab-booking/[searchQuery]/CarCardGlobal";
import BagIcon from "@/assets/image/bag_icon.svg";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import { userTypeMap } from "@/utils/searchEngineMap";
import { Tooltip } from "@mui/material";
import { useRouter } from "next/navigation";
import { BsFillTagsFill, BsFuelPump, BsHandbag } from "react-icons/bs";
import { FaCar, FaHandshakeSimple, FaPlus } from "react-icons/fa6";
import { IoStar } from "react-icons/io5";
import {
  MdAirlineSeatReclineExtra,
  MdLuggage,
  MdOutlineCurrencyRupee,
} from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

const InventoryVehicleGlobal = ({ item, tripTypeDetailsGlobal }) => {
  const route = useRouter();
  const dispatch = useDispatch();

  const { tripCode } = useSelector((state) => state.cabsSliceReducer);
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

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
    <>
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
                    Best Value
                    {/* {rating?.tag} */}
                  </span>
                </span>
                <span className="h-full w-full rounded-[30px] bg-[#99f3c0] absolute top-0 left-0 rotate-[352deg]"></span>
              </div>
              <img
                src={carDetails.vehicleImageLink}
                alt="Vehicle"
                className="w-full h-auto"
              />
              <div className="bg-[#F3F3F3] mt-2 rounded-[12px] py-1 flex justify-center w-[90%] mx-auto">
                <span className="text-wrap text-center text-[12px] leading-[16px] text-[#A3A3A3] font-normal">
                  {/* Hyundai i10, Suzuki Swift */}
                  {carDetails.carCategoryName}
                </span>
              </div>
            </div>
          </div>
          <div className="w-[67%]">
            <div className="flex flex-col gap-2 w-[92%] mx-auto">
              <div className="flex flex-col gap-0">
                <h2 className="text-[#373737] text-[20px] font-bold leading-[24px] capitalize">
                  {/* Fuel Efficient */}
                  {carDetails?.title}
                </h2>
                <span className="flex gap-1 items-center">
                  <span>{carDetails?.rating}</span>
                  <IoStar className="text-[#fec200] text-[16px]" />{" "}
                  <span className="text-[#373737] text-[14px] font-medium leading-[24px] whitespace-nowrap">
                    {carDetails.reviews} Reviews
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap gap-1">
                  <Tooltip
                    title={
                      <LuggageToolTip message={carDetails.checkinTooltip} />
                    }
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
                </div>

                <div className="flex items-center gap-1 ">
                  {/* <img src={SeatIcon.src} className="w-[20px]" alt="" /> */}
                  <MdAirlineSeatReclineExtra className="text-[#767676]" />
                  <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                    {carDetails.passengerCapacity} Seater
                    {/* {3} Seater */}
                  </span>
                  <span className="bg-[#E5E5E5] inline-block ms-1 h-[14px] w-[1px]"></span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-[#F0F0F0]"></div>

              <div className="flex flex-wrap gap-3 pb-2">
                {carDetails.extras.map((extra, index) => {
                  const formattedExtra = extra.toLowerCase(); // Normalize keys
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]"
                    >
                      {extraIcons[formattedExtra] || (
                        <BsFuelPump className="text-[#6A6A6A]" />
                      )}
                      <span className="text-[#6A6A6A] capitalize text-[14px]">
                        {extra}
                      </span>
                    </div>
                  );
                })}

                <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
                  <BsFuelPump className="text-[#6A6A6A]" />
                  <span className="text-[#6A6A6A] text-[14px] font-normal">
                    Meet & greet included
                    {/* {combustion_type} */}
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
              {fakePercentageOff}% off
            </button>
            <span className="flex items-center">
              <span className="flex items-center text-[#7878FF] text-[14px] font-normal line-through">
                <CurrencyConverter value={strikethroughPrice.toFixed(2)} />
              </span>
              <span className="flex items-center text-[#131313] text-[20px] leading-[32px] font-bold">
                <CurrencyConverter value={totalFare} />
              </span>
            </span>
            <span className="items-center flex-nowrap text-[#979797] flex">
              <FaPlus className="text-[14px]" />
              <span className="flex items-center text-[14px] font-semibold">
                <MdOutlineCurrencyRupee className="text-[14px]" />
                <span className="whitespace-nowrap">All inclusive</span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default InventoryVehicleGlobal;

const LuggageToolTip = ({ message }) => {
  return (
    <>
      <span>{message}</span>
    </>
  );
};
