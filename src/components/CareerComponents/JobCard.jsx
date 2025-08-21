import React from "react";

const JobCard = ({ job }) => {
  return (
    <div
      className=" rounded-lg p-5 bg-[#FFFFFF] relative 
           shadow-[4px_4px_0px_#0000001A] hover:shadow-[4px_4px_0px_#7878FF]"
    >
      <h3 className="text-[20px] leading-[20px] mb-3 font-bold text-[#333333]">
        {job.title}
      </h3>
      <p className="text-[16px] leading-[16px] font-normal text-[#ACACAC]">
        {job.location}
      </p>
      <hr className="mt-4" />
      <p className="text-base mt-4 font-bold  text-[#333333]">
        <span className="text-[16px] leading-[16px]  font-normal text-[#ACACAC]">
          Experience-
        </span>
        <span className="text-[#333333] font-bold"> {job.experience}</span>
      </p>
      <p className="text-base mt-2 font-bold text-[#333333]">
        <span className="text-[16px] leading-[16px]  font-normal text-[#ACACAC]">
          Job Type-
        </span>
        <span className="text-[#333333] font-bold"> {job.jobType}</span>
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-3">
        {job.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 text-[#7D7D7D] text-xs bg-[#F4F4F4] rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow Button */}

      <div className="w-full flex justify-end mt-2">
        <button
          className="text-[#7878FF]   rounded px-1 border border-[#7878FF]  transition"
          // onClick={() =>
          //   (window.location.href = `/job-details/${job.title
          //     .replace(/\s+/g, "-")
          //     .toLowerCase()}`)
          // }
          onClick={() =>
            (window.location.href = `/JobPosting`)
          }
        >
          ➜
        </button>
      </div>
    </div>
  );
};

export default JobCard;
