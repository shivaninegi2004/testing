import LocationItemAirport from "./LocationItemAirport";
import SuggestionTitle from "./SuggestionTitle";
import SuggestionLocationItem from "./SuggestionLocationItem";

const LocationListContainerV2 = ({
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
    <div className="flex flex-col gap-2 bg-white overflow-y-scroll h-[320px] w-full shadow-[0px_1px_2px_0px_#00000059] rounded-b-[4px]">
      {/* USER SUGGESTION */}
      {suggestionLocationList.length > 0 && (
        <>
          <SuggestionTitle title="Suggestions" />
          {suggestionLocationList.map((item, index) => (
            <SuggestionLocationItem
              onTapHandler={addLatlngHadler}
              fieldType={fieldType}
              key={index}
              item={item}
            />
          ))}
        </>
      )}

      {/* POPULAR AIRPORT */}
      {airportList.length > 0 && (
        <>
          <SuggestionTitle title="Popular Airport" />
          {airportList.map((item, index) => (
            <LocationItemAirport
              onTapHandler={addLatlngHadler}
              fieldType={fieldType}
              key={index}
              item={item}
            />
          ))}
        </>
      )}

      {popularCities?.length > 0 && (
        <>
          <SuggestionTitle title="Popular Cities" />
          {popularCities.map((item, index) => (
            <SuggestionLocationItem
              onTapHandler={addLatlngHadler}
              fieldType={fieldType}
              key={index}
              item={item}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default LocationListContainerV2;
