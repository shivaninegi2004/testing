import React from "react";
import Link from "next/link";

const TableOfContent = (props) => {
  const { mainContent, mainDesc, toc } = props?.data;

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
      <div className="bg-white flex flex-col gap-7 border border-[#7878FF] rounded-[12px] px-8 py-5 lg:mx-[143px] md:mx-[143px] mx-[20px] mb-[100px] mt-[40px]">
        <h2 className="text-[#000088] text-[24px] font-medium">
          Table of Content
        </h2>
        <div className="flex flex-col gap-3">
          {toc.length > 0 && toc?.map((item, i) => (
            <React.Fragment key={item.id}>
              <p className="flex items-center gap-3 text-[#6363A5]">
                <span>
                  {i + 1}
                  {")"}
                </span>
                <Link
                  href={`#${item.id}`}
                  className="font-medium"
                  onClick={(e) => handleScroll(e, item.id)}
                >
                  {item.content}
                </Link>
              </p>
              {/* Subheadings */}
              {item?.subheadings?.length > 0 && (
                <div className="ml-6 flex flex-col gap-2">
                  {item?.subheadings.map((sub, j) => (
                    <p
                      key={sub.id}
                      className="flex items-center gap-3 text-[#6363A5]"
                    >
                      <span>
                        {i + 1}.{j + 1}
                      </span>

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
            </React.Fragment>
          ))}
        </div>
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
