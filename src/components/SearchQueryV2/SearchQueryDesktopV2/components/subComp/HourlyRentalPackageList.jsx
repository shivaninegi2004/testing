


const HourlyRentalPackageList = ({ list, onClick = () => {} }) => {
  return (
    <div className="absolute top-[106%] left-0 h-full w-full rounded-md z-50">
      <div className="flex flex-col h-max bg-white">
        {Array.isArray(list) &&
          list.map((item, index) => (
            <PackageItem item={item} key={index} onClick={onClick} />
          ))}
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
        e.stopPropagation();
        onClick(item);
      }}
    >
      <span className="text-[#121212] text-base">{`${item?.hours} hrs ${item?.kilometers} kms`}</span>
    </div>
  );
};
