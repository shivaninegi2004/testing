"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import FAQImage from "../../assets/image/FAQImage.svg";
import Link from "next/link";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import Image from "next/image";
import axiosInstance from "@/service/axiosInstance";

const FAQ = () => {
  const [allFaq, setAllFaq] = useState([]);
  const [title, setTitle] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/faq/getAllCategoryWiseFaq`)
      .then((response) => {
        setAllFaq(response.data.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (allFaq.length > 0) {
      let res = allFaq?.map((item) => item?.categoryName);
      setTitle(res);
    }
  }, [allFaq]);
  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.querySelector(sectionId);
    if (section) {
      const sectionTop =
        section.getBoundingClientRect().top + window.pageYOffset;
      const offset = window.innerHeight / 2 - section.offsetHeight / 2; // Center the section
      window.scrollTo({
        top: sectionTop - offset,
        behavior: "smooth",
      });
    }
  };
  return (
    <div className="py-16 mx-auto bg-[#EDEDF3]">
      <div className="w-full relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]">
        <Container>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white text-3xl">
              Frequently Asked Questions (FAQ’s)
            </h2>
            <img src={FAQImage.src} alt="" className="h-fit w-96" />
          </div>
        </Container>
      </div>
      <Container>
        {allFaq.length > 0 ? (
          <>
            <div className="bg-white py-3 px-4 my-7 rounded-lg w-fit shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              <div className="flex gap-5 items-center">
                {title.map((item, i, arr) => {
                  return (
                    <p key={i} className="flex items-center ">
                      <Link
                        href={`#${item?.trim().split(" ").join("")}`}
                        scroll={true}
                        onClick={(e) =>
                          handleScrollToSection(
                            e,
                            `#${item?.trim().split(" ").join("")}`
                          )
                        }
                        className="text-[#808080] font-bold"
                      >
                        {item}
                      </Link>
                      {arr.length - 1 != i && (
                        <span className="border border-gray-200 w-[2px] h-4 ml-4"></span>
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-16 ">
              {allFaq.map((item, i) => {
                return (
                  <div
                    key={i}
                    id={item.categoryName?.trim().split(" ").join("")}
                    className="p-0"
                  >
                    <FaqSection item={item} />
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-center font-semibold text-2xl">No FAQ Available</p>
        )}
      </Container>
    </div>
  );
};

export default FAQ;
