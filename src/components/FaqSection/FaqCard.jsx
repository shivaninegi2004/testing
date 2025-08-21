"use client";
import React, { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
export const FaqCard = ({ ele }) => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = () => {
    setExpanded(!expanded);
  };
  return (
    <>
      <Accordion
        expanded={expanded}
        onChange={handleChange}
        className="p-4 custom-accordion shadow-2xl" // Apply custom class
        sx={{
          "&.MuiAccordion-root": {
            borderRadius: "12px", // Apply border-radius to root element
            marginBottom: "16px", // Add margin for spacing between accordions
            borderRadius: "12px", // Rounded corners
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

            "&.Mui-expanded": {
              borderRadius: "12px", // Keep rounded even when expanded
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
            },
          },
          "&:before": {
            display: "none", // This removes the underline
          },
        }}
      >
        <AccordionSummary
          //   expandIcon={<ExpandMoreIcon />}
          expandIcon={
            <span
              className={`p-1 rounded-md ${
                expanded ? "bg-[#7878FF]" : "bg-[#F7F7FF]"
              } flex justify-center items-center`}
            >
              {expanded ? (
                <RemoveIcon className=" text-white " />
              ) : (
                <AddIcon className="text-[#7878FF]" />
              )}
            </span>
          }
          aria-controls="panel1-content"
          id="panel1-header"
          sx={{
            "&.MuiAccordionSummary-root": {
              borderRadius: expanded ? "12px 12px 0 0" : "12px", // Rounded when expanded and collapsed
            },
          }}
        >
          <h3 className={`${expanded ? "text-[#4A3AFF] " : ""} text-[15px] font-medium`}>
            {ele.title}
          </h3>
        </AccordionSummary>
        <AccordionDetails
          className="text-[#6F6C90]"
          sx={{
            "&.MuiAccordionDetails-root": {
              borderRadius: "0 0 12px 12px", // Apply rounded corners at bottom
            },
          }}
        >
          <p>{ele.description}</p>
        </AccordionDetails>
      </Accordion>
    </>
  );
};
