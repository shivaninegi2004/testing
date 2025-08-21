import TripMapInfoImg from "../../../../assets/image/trip_map_img.svg";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { GoClock } from "react-icons/go";
import DistanceIcon from "../../../../assets/image/distance_icon.svg";
import TripMap from "./TripMap";
import {
  calculateTimeDifferenceInHours,
  getDayFromDate,
  getDifferenceInHours,
  getMonthYearFromDate,
  splitAndJoinStr,
} from "@/utils/util";
import { useSelector } from "react-redux";
import { DateTime } from "luxon";
import { useParams } from "next/navigation";

function convertMinutesToHours(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours} : ${remainingMinutes} `;
}

const TripMapInfoGlobal = (props) => {
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  // const { source, destination, packageSelected } = cabsSlice;

  const params = useParams();

  const { source, destination } = JSON.parse(
    decodeURIComponent(params.searchQuery)
  );

  const { modifySearchQuery, tripCode, isOfferAppied } = props;

  const shouldShowMap = !isOfferAppied && Number(tripCode) !== 3;

  const { totalDistance, totalTime, pickupDateTime, dropDateTime, timeZone } =
    modifySearchQuery || {};


  const timeZoneTemp = splitAndJoinStr(timeZone, "_", "/");

  return (
    <>
      {" "}
      <div className="w-full rounded-[8px] p-2 bg-white shadow-[0px_3px_12px_0px_#7373731F]">
        <div className="flex flex-col gap-2">
          {/* {isOfferAppied == false && tripCode !== 3 && (
        <div className="rounded-[16px] overflow-hidden relative z-10">
          <TripMap source={source} destination={destination} />
        </div>
      )} */}

          {shouldShowMap && (
            <div className="rounded-[16px] overflow-hidden relative z-10">
              <TripMap source={source} destination={destination} />
            </div>
          )}
          <div className="flex-col items-start gap-3 px-4 py-4 lg:flex hidden">
            <div className="border-b border-[#EAEAEA] pb-3 w-full">
              <h3 className="tex-[#000000] text-[16px] font-semibold leading-[20px]">
                Your Transfer
              </h3>
            </div>
            <div className="flex border-b border-[#EAEAEA] pb-3">
              <div
                className={
                  tripCode != 3 ? "w-6/12 border-e border-[EAEAEA]" : "w-full"
                }
              >
                <div className="flex flex-col w-full">
                  <div className="flex items-center gap-1">
                    <span className="inline-block size-[8px] bg-[#00D768] rounded-[50%]"></span>
                    <span className="text-[14px] text-[#909090] font-normal">
                      From
                    </span>
                  </div>
                  <h3 className="text-[#535353] text-[14px] leading-[16px] font-black">
                    {/* IGi Airport Delhi */}

                    {source?.sourceTitle}
                  </h3>
                </div>
              </div>

              {tripCode != 3 && (
                <div className="w-6/12 ps-2">
                  <div className="flex flex-col w-full">
                    <div className="flex items-center gap-1">
                      <span className="inline-block size-[8px] bg-[#FF0000] rounded-[50%]"></span>
                      <span className="text-[14px] text-[#909090] font-normal">
                        To
                      </span>
                    </div>
                    <h3 className="text-[#535353] text-[14px] leading-[16px] font-black">
                      {/* Sector 74, Honda chowk Gurug..... */}
                      {destination?.destinationTitle}
                    </h3>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex gap-2">
                <MdOutlineCalendarMonth className="font-semibold text-[#535353] " />
                {modifySearchQuery?.pickupDateTime && (
                  <span className="text-[14px] text-[#535353] font-normal leading-[14px]">
                    {/* 14 Aug,2024{" "} */}
                    {DateTime.fromISO(pickupDateTime)
                      .setZone(timeZoneTemp)
                      .toFormat("yyyy-MM-dd")}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <img
                  src={DistanceIcon.src}
                  className="font-semibold text-[#535353] "
                />
                <span className="text-[14px] text-[#535353] font-normal leading-[14px]">
                  {totalDistance} kms
                </span>
              </div>
              <div className="flex gap-2">
                <GoClock className="font-semibold text-[#535353] " />
                {totalTime && (
                  <span className="text-[14px] text-[#535353] font-normal leading-[14px]">
                    {/* {modifySearchQuery?.end_time.split(" ")[1]}
                10:00  */}
                    {convertMinutesToHours(totalTime)}
                    <span className="inline-block ms-1">hrs Appx.</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TripMapInfoGlobal;
