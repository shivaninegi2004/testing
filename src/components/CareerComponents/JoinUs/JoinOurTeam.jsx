"use client";
import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "@/service/axiosInstance";
import Container from "../../Container/Container";
import JobFilters from "./JobFilters";
import JobCard from "./JobCard";
import { isAbsoluteUrl } from "next/dist/shared/lib/utils";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
const JoinOurTeam = () => {
  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [allLocations, setAllLocations] = useState([]);
  const [jobsByDepartment, setJobsByDepartment] = useState([]);
  const filterRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = {
          isActive: true,
          page: currentPage,
          department: selectedCategory,
          location: selectedLocation,
        };

        const response = await axiosInstance.get(
          "http://localhost:3000/global/app/v1/careers/jobs",
          { params }
        );

        // Check if response is successful (status 200)
        if (response.status === 200) {
          const data = response.data;

          setJobs(data.jobs);
          setTotalJobs(data.totalJobs);
          setTotalPages(data.totalPages);
          setCurrentPage(data.currentPage);

          const locations = data.jobsByLocation
            .map((item) => item._id)
            .filter((loc) => loc !== "All")
            .sort();
          setAllLocations(["All", ...locations]);

          setJobsByDepartment(data.jobsByDepartment);
        } else {
          console.error("Failed to fetch jobs. Status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
        dispatch(hideLoader());
      }
    };

    fetchJobs();
  }, [selectedCategory, selectedLocation, currentPage]);

  // Reset page to 1 when filters change
  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  // Pagination logic
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    filterRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const getPagination = () => {
    const pages = [];

    if (totalPages <= 1) return [1]; // Only show page 1 if there's one page

    pages.push(1); // Always show first page

    if (currentPage > 3) {
      pages.push("...");
    }

    if (currentPage > 2) {
      pages.push(currentPage - 1);
    }
    if (currentPage !== 1 && currentPage !== totalPages) {
      pages.push(currentPage);
    }
    if (currentPage < totalPages - 1) {
      pages.push(currentPage + 1);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages); // Always show last page

    return pages.filter((v, i, a) => a.indexOf(v) === i); // Remove duplicates
  };

  return (
    <div className="p-4 sm:p-10 pt-10 pb-10 bg-[#E5E5ED]">
      <Container>
        <h2 className="text-[24px] leading-[28px] sm:text-[32px] sm:leading-[32px] mb-5 sm:mb-10 sm:mt-10 text-[#130B50] font-medium text-center">
          Join Our Team!
        </h2>
        <div ref={filterRef} className="sm:px-0">
          <JobFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={handleFilterChange(setSelectedCategory)}
            selectedLocation={selectedLocation}
            setSelectedLocation={handleFilterChange(setSelectedLocation)}
            allLocations={allLocations}
            totalJobCount={totalJobs}
            jobsByDepartment={jobsByDepartment}
          />
        </div>

        <div className="my-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:px-0">
          {loading ? (
            <p className="text-center text-gray-600">Loading jobs...</p>
          ) : jobs.length > 0 ? (
            jobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p className="text-center text-gray-600">
              At the moment, there are no job openings matching your preferences.
            </p>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {getPagination().map((page, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-md ${
                  page === currentPage
                    ? "bg-[#130B50] text-white"
                    : "bg-white text-[#130B50]"
                }`}
                onClick={() =>
                  typeof page === "number" && handlePageChange(page)
                }
                disabled={typeof page !== "number"}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};

export default JoinOurTeam;
