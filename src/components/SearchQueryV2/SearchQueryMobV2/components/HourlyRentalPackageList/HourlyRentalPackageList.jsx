import { Modal } from "@mui/material";
import React from "react";
import { IoArrowBack } from "react-icons/io5";

// isOpenModal = { isOpenModal };
// closeHandler = { handlerCloseModal };
// onClick = { onSelectPackageHandler };

const HourlyRentalPackageList = ({ isOpenModal, list, onClick = () => {} ,closeHandler }) => {
  return (
    <>
      <Modal open={isOpenModal}
      >
        <div className="w-full bg-[#EDEDF3] px-3 py-4 h-full">
          <button
            className="text-[24px]"
            onClick={(e) => {
              e.stopPropagation();
              closeHandler();
            }}
          >
            <IoArrowBack />
          </button>

          {/*  */}

          <div>
            {list.map((item, index) => {
              return <PackageItem key={index} item={item} onClick={onClick} />;
            })}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default HourlyRentalPackageList;

const PackageItem = ({ item, onClick = () => {} }) => {
  return (
    <div
      className={`py-2 px-3 hover:bg-[#dfdede] bg-white border-b rounded`}
      onClick={(e) => {
        e.stopPropagation();
        onClick(item);
      }}
    >
      <span className="text-[#121212] text-base">{`${item?.hours} hrs ${item?.kilometers} kms`}</span>
    </div>
  );
};
