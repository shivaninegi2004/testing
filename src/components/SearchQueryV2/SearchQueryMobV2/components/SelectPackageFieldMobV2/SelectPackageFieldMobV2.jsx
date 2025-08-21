import FieldTitleMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldValueMobV2";
import React, { useState } from "react";
import HourlyRentalPackageList from "../HourlyRentalPackageList/HourlyRentalPackageList";

const SelectPackageFieldMobV2 = ({
  fieldTitle = "",
  valueText = "",
  icon,
  list = [],
  onClick = () => {},
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handlerOpenModal = () => setIsOpenModal(true);
  const handlerCloseModal = () => setIsOpenModal(false);

  const onSelectPackageHandler = (packageVal) => {
    onClick(packageVal);
    handlerCloseModal();
  };

  return (
    <>
      <div
        className="relative grow items-center py-3 px-4 border border-[#E9E9FF] rounded-[8px] overflow-hidden"
        onClick={() => handlerOpenModal()}
      >
        <div className="flex justify-between items-center w-full">
          <div className="flex flex-col gap-2 w-full">
            <FieldTitleMobV2 fieldTitle={fieldTitle} />
            <FieldValueMobV2 valueText={valueText} />
          </div>
        </div>
        {
          <HourlyRentalPackageList
            isOpenModal={isOpenModal}
            list={list}
            closeHandler={handlerCloseModal}
            onClick={onSelectPackageHandler}
          />
        }
      </div>
    </>
  );
};

export default SelectPackageFieldMobV2;
