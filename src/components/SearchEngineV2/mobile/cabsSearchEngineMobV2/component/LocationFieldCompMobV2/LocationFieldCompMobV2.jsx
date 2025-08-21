import React, { useState } from "react";
import FieldTitleMobV2 from "../SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "../SubCompMob/FieldValueMobV2";
import MyAutoCompleteMobV2 from "@/components/MyAutoComeplete/MyAutoCompleteV2/MyAutoCompleteMobV2";

const LocationFieldCompMobV2 = ({
  valueText,
  fieldTitle,
  icon,
  ref,
  setLocation,
  placeholder = "from",
  isError = false,
  errorMessage = "",
  popularAirport = [],
  fieldType,
  popularCities = [],
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handlerOpenModal = () => setIsOpenModal(true);
  const handlerCloseModal = () => setIsOpenModal(false);

  const onSelectionLocationHandler = (value) => {
    handlerCloseModal();
    setLocation(value);
  };

  return (
    <>
      <div
        className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px] relative"
        onClick={handlerOpenModal}
      >
        <FieldTitleMobV2 fieldTitle={fieldTitle} />
        <FieldValueMobV2 valueText={valueText} placeholder={placeholder} />
        {/* ERROR MESSAGE DISPLAY */}
        {isError && (
          <span className="text-[#f24d4d] absolute bottom-1 text-[10px] font-medium">
            {errorMessage}
          </span>
        )}

        <MyAutoCompleteMobV2
          isOpen={isOpenModal}
          placeholder={placeholder}
          popularAirport={popularAirport}
          popularCities={popularCities}
          fieldType={fieldType}
          closeHandler={handlerCloseModal}
          onClick={onSelectionLocationHandler}
        />
      </div>
    </>
  );
};

export default LocationFieldCompMobV2;
