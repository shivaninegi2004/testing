"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axiosInstance from "@/service/axiosInstance";
import Container from "@/components/Container/Container";
import apartment from "@/assets/image/CareerImages/apartment.svg";
import location_on from "@/assets/image/CareerImages/location_on.svg";
import calendar_clock from "@/assets/image/CareerImages/calendar_clock.svg";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

const JobPosting = () => {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("id");
  const title = searchParams.get("title");
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const handleApplyNowClick = () => {
    dispatch(showLoader());
    setTimeout(() => {
      dispatch(hideLoader());
    }, 2000);
  };

  useEffect(() => {
    if (!jobId) return;

    const fetchJobDetails = async () => {
      setLoading(true);

      try {
        const response = await axiosInstance.get(
          `http://localhost:3000/global/app/v1/careers/jobs/${jobId}`
        );

        // Check if response is successful (status 200)
        if (response.status === 200) {
          setJob(response.data.job);
        } else {
          console.error(
            "Failed to fetch job details. Status:",
            response.status
          );
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [jobId]);

  const getPostedTime = (dateString) => {
    const updatedDate = new Date(dateString);
    const now = new Date();

    const diffInMs = now - updatedDate;
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays < 30) {
      return `Posted ${diffInDays} days ago`;
    } else {
      const diffInMonths = Math.ceil(diffInDays / 30);
      return `Posted ${diffInMonths} months ago`;
    }
  };

  if (loading)
    return <p className="text-center text-gray-600">Loading job details...</p>;
  if (!job) return <p className="text-center text-red-600">Job not found.</p>;

  return (
    <Container>
      <div className="p-4 md:p-[40px] bg-gray-50 rounded-lg shadow-md my-[40px] mx-[16px] md:mx-[0px] md:my-[80px] pb-[64px]">
        <h1 className="text-[24px] md:text-[32px] font-bold text-[#7878FF] pb-[20px]">
          {job.title}
        </h1>
        <div className="flex items-center gap-3 md:gap-6 md:mt-2">
          <span className="flex gap-2 text-[16px] md:text-[16px] text-[#333333]">
            <img src={apartment.src} alt="Company" /> {job.company}
          </span>
          <span className="flex gap-2 text-[12px] md:text-[16px] text-[#333333]">
            <img src={location_on.src} alt="Location" /> {job.location}
          </span>
          <span className="flex gap-2 text-[12px] md:text-[16px] text-[#333333]">
            <img src={calendar_clock.src} alt="Posted Date" />{" "}
            {getPostedTime(job.updatedAt)}
          </span>
        </div>
        <div className="mt-[32px] text-gray-600 pb-[36px]">
          <p>
            <strong className="text-[#676767]">Job Type:</strong> {job.jobType}
          </p>
          <p>
            <strong className="text-[#676767]">Experience:</strong>{" "}
            {job.experience.min} - {job.experience.max} years
          </p>
        </div>
        <hr className="text-[#E6E6E6]" />
        <div className="my-[36px]">
          <h2 className="font-medium text-[#000000] text-[20px] pb-[12px]">
            About the Role
          </h2>
          <p className="text-[#676767] text-[16px] leading-[24px]">
            {job.description}
          </p>
        </div>
        <div className="my-[36px]">
          <h2 className="text-[20px] font-medium text-[#000000] pb-[12px]">
            Key Responsibilities
          </h2>
          <ul className="list-disc list-inside">
            {job.responsibilities.map((res, index) => (
              <li key={index} className="text-[#676767] text-[16px] mb-[6px]">
                {res}
              </li>
            ))}
          </ul>
        </div>
        <div className="my-[36px]">
          <h2 className="text-[20px] font-medium text-[#000000] pb-[12px]">
            Requirements & Qualifications
          </h2>
          <ul className="list-disc list-inside">
            {job.qualifications.map((qual, index) => (
              <li key={index} className="text-[#676767] text-[16px] mb-[6px]">
                {qual}
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-[36px]">
          <h2 className="text-[20px] font-medium text-[#000000] pb-[12px]">
            Perks & Benefits
          </h2>
          <ul className="list-disc list-inside">
            {job.perksBenefits.map((perk, index) => (
              <li key={index} className="text-[#676767] text-[16px] mb-[6px]">
                {perk}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={{ pathname: "/ApplyJob", query: { id: jobId, title: title } }}
        >
          <button
            onClick={handleApplyNowClick}
            className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[12px_24px] text-[20px] rounded-[12px] text-[#fff] shadow-[0_4px_4px_0_rgba(0,0,0,0.1)] hover:transform hover:scale-105 transition-transform duration-300 "
          >
            Apply Now
          </button>
        </Link>
      </div>
    </Container>
  );
};

export default JobPosting;
