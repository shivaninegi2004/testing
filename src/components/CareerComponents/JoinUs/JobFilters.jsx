
"use client";
import React, { useState } from "react";
import arrow_image from "@/assets/image/CareerImages/arrow_down.svg";

const JobFilters = ({
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  allLocations,
  totalJobCount,
  jobsByDepartment,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const departmentCounts = jobsByDepartment.reduce((acc, item) => {
    acc[item._id] = item.count;
    return acc;
  }, {});

  const staticDepartments = [
    "Technology",
    "Marketing",
    "HR",
    "Operations",
    "Sales",
    "Others",
  ];

  const departments = [
    { name: "All", count: totalJobCount },
    ...staticDepartments.map((dept) => ({
      name: dept,
      count: departmentCounts[dept] || 0,
    })),
  ];

  // Filter location counts based on current department selection
  const locationOptions = allLocations.map((loc) => {
    if (loc === "All") return { name: "All", count: totalJobCount };

    const filteredCount = jobsByDepartment.reduce((sum, dept) => {
      if (
        (selectedCategory === "All" || dept._id === selectedCategory) &&
        dept._id === loc
      ) {
        return sum + (dept.count || 0);
      }
      return sum;
    }, 0);

    return { name: loc, count: filteredCount };
  });

  return (
    <div className="flex flex-wrap gap-4 justify-start items-center bg-[#E5E5ED]">
      {/* Location Filter Dropdown */}
      <div className="relative w-full sm:w-80">
        <div
          className="rounded-xl bg-[#FFFFFF] text-[#8D8D8D] px-5 py-2 text-base font-medium w-full h-10 shadow-sm appearance-none border-none focus:outline-none focus:ring-0 cursor-pointer"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="text-black">{selectedLocation}</span>
          <span className="absolute top-1/2 right-7 transform -translate-y-1/2 pointer-events-none">
            <img
              src={arrow_image.src}
              alt="Dropdown Arrow"
              className="w-2 h-1"
            />
          </span>
        </div>

        {isDropdownOpen && (
          <ul className="absolute top-10 left-0 w-full bg-white border shadow-lg rounded-lg z-10 max-h-60 overflow-y-auto">
            {locationOptions.map((loc, index) => (
              <li
                key={index}
                onClick={() => {
                  setSelectedLocation(loc.name);
                  setIsDropdownOpen(false);
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between"
              >
                <span>{loc.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Department Filters */}
      <div className="flex flex-wrap gap-4">
        {departments.map((dept, index) => (
          <span key={dept.name} className="flex items-center">
            <button
              className={`px-2 py-2 rounded-lg text-base font-normal transition-shadow duration-300 ${
                selectedCategory === dept.name
                  ? "bg-white text-black shadow-[0px_2px_0px_#7878FF]"
                  : "bg-[#E5E5ED] text-[#767676]"
              }`}
              onClick={() => setSelectedCategory(dept.name)}
            >
              {dept.name} ({dept.count})
            </button>
            {index !== departments.length - 1 && (
              <span className="ml-4 text-[#D4D4D4]">|</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JobFilters;
