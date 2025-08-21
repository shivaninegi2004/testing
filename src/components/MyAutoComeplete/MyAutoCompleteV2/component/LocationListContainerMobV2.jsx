import React from "react";
import SuggestionTitle from "./SuggestionTitle";
import SuggestionLocationItemMobV2 from "./SuggestionLocationItemMobV2";
import LocationItemAirport from "./LocationItemAirport";
import LocationItemAirportMob from "./LocationItemAirportMob";

const LocationListContainerMobV2 = ({
  suggestionLocationList = [],
  airportList = [],
  popularCities = [],
  fieldType,
  onClick = () => {},
}) => {
  const addLatlngHadler = (latlngValue) => {
    onClick(latlngValue);
  };
  return (
    <>
      <div className="flex flex-col w-full gap-4 bg-white rounded-[12px] pt-6 pb-4">
        <div className="flex flex-col h-[360px] overflow-y-scroll">
          {/* USER SUGGESTION */}
          {suggestionLocationList.length > 0 && (
            <>
              <SuggestionTitle title="Suggestions" />
              {suggestionLocationList.map((item, index) => (
                <SuggestionLocationItemMobV2
                  onTapHandler={addLatlngHadler}
                  key={index}
                  item={item}
                />
              ))}
            </>
          )}

          {popularCities.length > 0 && (
            <>
              <SuggestionTitle title="Popular Cities" />
              {popularCities.map((item, index) => (
                <SuggestionLocationItemMobV2
                  onTapHandler={addLatlngHadler}
                  key={index}
                  item={item}
                />
              ))}
            </>
          )}

          {airportList.length > 0 && (
            <>
              <SuggestionTitle title="Popular Airport" />
              {airportList.map((item, index) => (
                <LocationItemAirportMob
                  onTapHandler={addLatlngHadler}
                  fieldType={fieldType}
                  key={index}
                  item={item}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default LocationListContainerMobV2;
