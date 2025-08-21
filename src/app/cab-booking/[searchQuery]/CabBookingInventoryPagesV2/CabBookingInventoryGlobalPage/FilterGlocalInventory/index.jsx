import React from "react";

const FilterGlocalInventory = ({
  filterCategoryList,
  filterCategoryMap,
  selectedFilter,
  onClick,
}) => {

  const totalInventory = Object.values(filterCategoryMap).reduce(
    (accumulator, curr) => accumulator + curr
  );

  return (
    <div className="flex gap-4 pb-2 border-b-[1px] border-[#b7b7bb] bg-[#EDEDF3] relative">
      {Array.isArray(filterCategoryList) &&
        filterCategoryList.map((item, i) => {
          const isSameItem =
            item.toLowerCase() === selectedFilter.toLowerCase();
          const frequencyCount = filterCategoryMap[item];
          return (
            <>
              <button
                onClick={() => {
                  onClick(item);
                }}
                className={` ${
                  isSameItem
                    ? "border-[#4a9fff] bg-[#7878FF] text-white"
                    : "bg-white text-[#959598]"
                } font-normal py-1 px-2 rounded capitalize`}
              >
                {item?.toLocaleLowerCase() === "all".toLocaleLowerCase()
                  ? `${item} (${totalInventory})`
                  : `${item} (${frequencyCount})`}
              </button>
            </>
          );
        })}
    </div>
  );
};

export default FilterGlocalInventory;
