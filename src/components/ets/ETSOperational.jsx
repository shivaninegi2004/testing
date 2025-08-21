import React from "react";
import Container from "@/components/Container/Container";
import etsOp from "@/assets/image/etsOperational.svg";
import CheckIcon from "@mui/icons-material/Check";
import Link from 'next/link'

const ETSOperational = () => {
  return (
    <div className="py-[60px]">
      <Container>
        <div>
          <h2 className="text-[32px] font-bold text-center text-[#000088]">
            Employee Transportation Operational Cycle
          </h2>
        </div>
        <div className="flex justify-between mt-10">
          <div
            className="w-[308px] bg-[#fff] p-6 flex flex-col gap-4 rounded-[12px]"
            style={{
              boxShadow:
                "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px",
            }}
          >
            <p className="text-[#000088] font-semibold text-[18px]">
              The solution can be achieved by
            </p>

            <div className="fle flex-col gap-6 text-[16px]">
              <p className="flex gap-2">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <span className="text-[#4B4B4B]">
                  Adopting multi‐levers of process improvements
                </span>
              </p>
              <p className="flex gap-2">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <span className="text-[#4B4B4B]">
                  Implementing technological solutions for routing, rostering,
                  tracking, & accurate billing
                </span>
              </p>
              <p className="flex gap-2">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <span className="text-[#4B4B4B]">
                  Using technology to provide best safety and security processes
                  for employees
                </span>
              </p>
            </div>
            <Link
              href="/contact-us"
              className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-center rounded-[12px] text-[#fff] w-full py-2"
            >
              Contact Us Today!
            </Link>
          </div>
          <div>
            <img src={etsOp.src} alt="" />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ETSOperational;
