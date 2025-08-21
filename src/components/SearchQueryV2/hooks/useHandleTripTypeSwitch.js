import { searchEngineMap } from "@/utils/searchEngineMap";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { JsDateToLuxon } from "../helpfunction";

const useHandleTripTypeSwitch = ({
  userSelectedTripCode,
  singleStartDate,
  handlerDateRange,
  handlerSetStopApiCall = () => {},
}) => {
  const { searchQuery } = useParams();
  const searchQueryAsObject = JSON.parse(decodeURIComponent(searchQuery));
  const { tripCode } = searchQueryAsObject || {};

  const isRoundTrip =
    parseInt(userSelectedTripCode) === parseInt(searchEngineMap.TWO_WAY);
  const isHourlyRental =
    parseInt(userSelectedTripCode) === parseInt(searchEngineMap.HOURLY_RENTAl);

  console.log(userSelectedTripCode, "userSelectedTripCode");

  useEffect(() => {
    if (!isHourlyRental) {
      handlerSetStopApiCall(false);
    }

    if (isRoundTrip) {
      //   console.log(singleStartDate, "singleStartDate");
      const fromDateLuxon = JsDateToLuxon(singleStartDate).set({
        hours: 0,
        minutes: 0,
        seconds: 0,
      });
      const toDateLuxon = fromDateLuxon.plus({ days: 1 });
      //   console.log(
      //     {
      //       from: fromDateLuxon.toJSDate(),
      //       to: toDateLuxon.toJSDate(),
      //     },
      //     "fromDateLuxon"
      //   );
      // handlerDateRange({
      //   from: fromDateLuxon.toJSDate(),
      //   to: toDateLuxon.toJSDate(),
      // });

      if (tripCode != searchEngineMap.TWO_WAY && isRoundTrip) {
        handlerDateRange({
          from: fromDateLuxon.toJSDate(),
          to: toDateLuxon.toJSDate(),
        });
      }
    }
  }, [userSelectedTripCode]);
};

export default useHandleTripTypeSwitch;
