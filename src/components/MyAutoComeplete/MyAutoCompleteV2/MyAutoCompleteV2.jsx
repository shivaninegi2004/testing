import SearchQueryInputV2 from "./component/SearchQueryInputV2";
import LocationListContainerV2 from "./component/LocationListContainerV2";
import { useAutocomplete } from "./hooks/useAutocomplete";

const MyAutoCompleteV2 = ({
  placeholder = "",
  onClick = () => {},
  fieldType,
  popularAirport = [],
  popularCities = [],
}) => {
  const { query, setQuery, location: suggestionLocation } = useAutocomplete({});

  const handleClick = (event) => {
    event.stopPropagation();
    // Prevent the click event from propagating to the parent
  };


  return (
    <div
      className="absolute w-[360px] top-[38%] left-[0px] z-[99] shadow-[0px_1px_6px_0px_#00000033]"
      onClick={handleClick}
    >
      <div className="flex flex-col w-full h-full bg-white rounded-[4px]">
        <SearchQueryInputV2
          placeholder={placeholder}
          query={query}
          setQuery={setQuery}
        />
        <LocationListContainerV2
          suggestionLocationList={suggestionLocation}
          airportList={popularAirport}
          popularCities={popularCities}
          onClick={onClick}
          fieldType={fieldType}
        />
      </div>
    </div>
  );
};

export default MyAutoCompleteV2;
