import React, { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const TableOfContent = (props) => {
  const { mainContent, mainDesc, toc } = props?.data;
  const [tocBool, setTocBool] = useState(true);
  const handleScroll = (event, id) => {
    event.preventDefault(); // Prevent default scroll behavior
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const topOffset =
        targetElement.getBoundingClientRect().top +
        window.scrollY -
        window.innerHeight / 4 +
        targetElement.offsetHeight / 4; // Center the element
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Table of Content */}
      <div className=" flex flex-col gap-2 lg:mx-[143px] md:mx-[143px] mx-[20px]  mt-[40px]">
        <p className="text-[24px] text-[#000088]">
          Table of Content {"["}
          <button
            onClick={() => setTocBool(!tocBool)}
            className="text-orange-400 text-[16px]"
          >
            {!tocBool ? "Show" : "Hide"}
          </button>
          {"]"}
        </p>
        {tocBool && (
          <div className="ml-2">
            {toc.length > 0 && (
              <div className="flex flex-col gap-2">
                {toc?.map((sub, i) => (
                  <p
                    key={sub.id}
                    className="flex items-center gap-3 text-[#6363A5] leading-4"
                  >
                    <span>{i + 1}.</span>

                    <Link
                      href={`#${sub.id}`}
                      className="font-medium"
                      onClick={(e) => handleScroll(e, sub.id)}
                    >
                      {/* {sub.content} */}
                      {sub?.content?.replace(/^\d+\.\s*|:$/g, "")}
                    </Link>
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="lg:px-[143px] md:px-[20px] px-[20px]">
        <p className="text-[16px] font-medium text-center mb-[40px]">
          {mainDesc}
        </p>
      </div>

      <div className="lg:px-[143px] md:px-[20px] px-[20px]">
        <div
          id="tod_Content"
          dangerouslySetInnerHTML={{ __html: mainContent }}
        ></div>
      </div>
    </div>
  );
};

export default TableOfContent;
