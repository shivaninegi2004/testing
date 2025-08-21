import React from "react";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const HourlyRentalPackageList = ({ list, onClick = () => {} }) => {
  return (
    <div className="absolute top-[0] left-0 h-screen w-full rounded-md z-[100] bg-white/90">
       <span><ArrowBackIosIcon className="text-[14px] py-1" />{""}Back</span>
      <div className="flex flex-col h-max">
       
        {Array.isArray(list) &&
          list.map((item, index) => <PackageItem item={item} key={index} onClick={onClick}/>)}
      </div>
    </div>
  );
};

export default HourlyRentalPackageList;

const PackageItem = ({ item, onClick = () => {} }) => {
  return (
    <div
      className={`py-2 px-3 hover:bg-[#dfdede] bg-white border-b rounded`}
      onClick={(e) => {
        e.stopPropagation()
        onClick(item);
      }}
    >
      <span className="text-[#121212] text-base">{`${item?.hours} hrs ${item?.kilometers} kms`}</span>
    </div>
  );
};
