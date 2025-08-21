import React from "react";
import { useAutocomplete } from "./hooks/useAutocomplete";
import { IoArrowBack } from "react-icons/io5";
import { Modal } from "@mui/material";
import SearchQueryInputMobV2 from "./component/SearchQueryInputMobV2";
import LocationListContainerV2 from "./component/LocationListContainerV2";
import LocationListContainerMobV2 from "./component/LocationListContainerMobV2";

const MyAutoCompleteMobV2 = ({
  isOpen,
  placeholder,
  onClick = () => {},
  popularAirport = [],
  popularCities = [],
  // SET LOCATION STATE
  fieldType,
  closeHandler = () => {}, // CLOSE MODAL
}) => {
  const {
    query,
    setQuery,
    location: suggestionLocation,
    onSelectionLocationHandler,
  } = useAutocomplete({});

  const onLocationSelectHandler = (newLocationValue) => {
    onClick(newLocationValue);
    closeHandler();
  };

  return (
    <Modal open={isOpen}>
      <div className="w-full bg-[#EDEDF3] px-3 py-4 h-full">
        <div>
          <button
            className="text-[24px]"
            onClick={(e) => {
              e.stopPropagation();
              closeHandler();
            }}
          >
            <IoArrowBack />
          </button>
          <SearchQueryInputMobV2
            placeholder={placeholder}
            query={query}
            setQuery={setQuery}
          />

          <LocationListContainerMobV2
            suggestionLocationList={suggestionLocation}
            airportList={popularAirport}
            popularCities={popularCities}
            onClick={onLocationSelectHandler}
            fieldType={fieldType}
          />
        </div>
      </div>
    </Modal>
  );
};

export default MyAutoCompleteMobV2;
