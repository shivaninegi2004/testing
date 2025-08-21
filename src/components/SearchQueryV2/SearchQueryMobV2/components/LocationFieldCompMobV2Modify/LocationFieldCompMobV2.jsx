import MyAutoCompleteMobV2 from "@/components/MyAutoComeplete/MyAutoCompleteV2/MyAutoCompleteMobV2";
import FieldTitleMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldValueMobV2";
import React, { useState } from "react";

const LocationFieldCompMobV2Modify = ({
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
    <div className="flex flex-col gap-1">
      <div
        className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]"
        onClick={handlerOpenModal}
      >
        <FieldTitleMobV2 fieldTitle={fieldTitle} />
        <FieldValueMobV2 valueText={valueText} placeholder={placeholder} />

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
      {isError && (
        <span className="text-[12px] font-semibold leading-4 text-red-500">
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default LocationFieldCompMobV2Modify;
