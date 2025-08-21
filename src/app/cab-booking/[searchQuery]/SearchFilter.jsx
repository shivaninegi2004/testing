import { useState } from "react";

const SearchFilter = ({
  filter,
  selectedFilter,
  setSelectedFilter,
  filterCategoryMap,
  totalVehicle,
}) => {
  // const arr = ["All", "Sedan", "SUV", "Hatchbacks", "Limousine", "Minibus", "Buses", "MUVs", "Black"];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const handleFilterChange = (index) => {
    setIsPageLoading(true);
    setSelectedIndex(index);

    // // Simulate API request delay
    setTimeout(() => {
      setSelectedFilter(filter[index]); // Update filter state in the parent component
      setIsPageLoading(false);
    }, 200); // Adjust delay based on actual API call time
  };

  return (
    <div className="flex flex-col">
      {/* Filter Buttons */}
      <div className="flex gap-4 pb-2 border-b-[1px] border-[#b7b7bb] bg-[#EDEDF3] relative">
        {filter.map((item, index) => (
          <button
            key={index}
            onClick={() => handleFilterChange(index)}
            className={`pb-2 transition-all text-[13px] capitalize relative  py-1 px-2 rounded ${
              selectedIndex === index
                ? "border-b-2 border-[#4a9fff] font-bold bg-[#7878FF] text-white"
                : "text-[#959598] border-b-2 border-transparent bg-white"
            }`}
            disabled={isPageLoading}
          >
            {item}
            <span className="inline-block px-1">
              ({" "}
              {item?.toLocaleLowerCase() === "all".toLocaleLowerCase()
                ? totalVehicle
                : filterCategoryMap[filter[index]]}{" "}
              )
            </span>
          </button>
        ))}
      </div>

      {/* Loading Skeleton */}
      {/* {isPageLoading ? (
        <div className="flex flex-col gap-6 py-4 px-6 w-full">
          {[1, 2, 3, 4].map((_, index) => (
            <SearchInvertorySkeleton key={index} />
          ))}
        </div>
      ) : null} */}
    </div>
  );
};

export default SearchFilter;
