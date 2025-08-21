const AmenitiesItem = ({ amenetiesText = "", amenitiesIcon = "" }) => {
  return (
    <>
      <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
        <img src={amenitiesIcon} alt="" />
        <span className="text-[#6A6A6A] text-[12px] font-normal capitalize">
          {amenetiesText.toLowerCase()}
        </span>
      </div>
    </>
  );
};

export default AmenitiesItem;
