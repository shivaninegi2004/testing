import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
const JobCard = ({ job }) => {
  const dispatch = useDispatch();
  // Convert experience object to a formatted string if it exists
  const experienceText =
    job.experience && typeof job.experience === "object"
      ? `${job.experience.min} - ${job.experience.max} years`
      : "N/A";

  return (
    <div className="rounded-lg p-5 bg-[#FFFFFF] relative shadow-[4px_4px_0px_#0000001A] hover:shadow-[4px_4px_0px_#7878FF]">
      <h3 className="text-[20px] leading-[20px] mb-3 font-bold text-[#333333]">
        {job.title}
      </h3>
      <p className="text-[16px] leading-[16px] font-normal text-[#ACACAC]">
        {job.location}
      </p>
      <hr className="mt-4" />
      <p className="text-base mt-4 font-bold text-[#333333]">
        <span className="text-[16px] leading-[16px] font-normal text-[#ACACAC]">
          Experience -
        </span>{" "}
        {experienceText}
      </p>
      <p className="text-base mt-2 font-bold text-[#333333]">
        <span className="text-[16px] leading-[16px] font-normal text-[#ACACAC]">
          Job Type -
        </span>{" "}
        {job.jobType}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-3">
        {job.skills && job.skills.length > 0 ? (
          job.skills.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 text-[#7D7D7D] text-xs bg-[#F4F4F4] rounded"
            >
              {skill}
            </span>
          ))
        ) : (
          <span className="px-2 py-1 text-[#7D7D7D] text-xs bg-[#F4F4F4] rounded">
            No Skills
          </span>
        )}
      </div>

      {/* Arrow Button */}
      <div className="w-full flex justify-end mt-2">
        <Link
          href={{
            pathname: "/JobPosting",
            query: { id: job._id, title: job.title },

            // Pass the job's unique ID
          }}
          className="text-[#7878FF] rounded px-1 border border-[#7878FF] transition"
        >
          <span
            onClick={() => {
              dispatch(showLoader());
              setTimeout(() => {
                dispatch(hideLoader());
              }, 1000);
            }}
          >
            ➜
          </span>
        </Link>
      </div>
    </div>
  );
};

// PropTypes validation
JobCard.propTypes = {
  job: PropTypes.shape({
    title: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    experience: PropTypes.shape({
      min: PropTypes.number,
      max: PropTypes.number,
    }),
    jobType: PropTypes.string.isRequired,
    skills: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default JobCard;
