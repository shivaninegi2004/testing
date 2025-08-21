"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import InvestBanner from "./assets/InvestorCorner.svg";
import { IoEyeOutline } from "react-icons/io5";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Link from "next/link";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { baseUrl } from "@/baseUrl";

// import AddIcon from "@mui/icons-material/Add";
// import RemoveIcon from "@mui/icons-material/Remove";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
      className="w-full"
    >
      {value === index && (
        <Box sx={{ p: 3 }} className=" bg-white rounded-[12px]">
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

const InverstorCorner = () => {
  const [indexValue, setIndexValue] = useState(0);
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const data = [
    {
      title: "Initial Public Offer",
      field: [
        {
          subtitle: "Draft Red Herring Prospectus (DRHP)",
          url: "/Content/WiseTravelIndia-DRHP.pdf",
        },
        {
          subtitle: "Addendum to DRHP",
          url: "/Content/WiseTravelAddendum-29012024Final.pdf",
        },
        {
          subtitle: "Red Herring Prospectus (RHP)",
          url: "/Content/WiseTravelIndia-RHP.pdf",
        },
        {
          subtitle: "Addendum to RHP",
          url: "/Content/WiseTravel-Addendum-to-RHP-09022024-QRcode.pdf",
        },
        {
          subtitle: "Abridged Prospectus",
          url: "/Content/2-Wise-travel-Abridge.pdf",
        },
        {
          subtitle: "Post Issue Advertisement",
          url: "/Content/WTI-BOA.pdf",
        },
      ],
    },
    {
      title: "Policies",
      field: [
        {
          subtitle: "Policy on Preservation of Documents",
          url: "/Content/WTI-Archival-Policy.pdf",
        },
        {
          subtitle: "Code for Board & SMP",
          url: "/Content/WTI-Code-of-Conduct-Policy.pdf",
        },
        {
          subtitle: "Code for Independent Directors",
          url: "/Content/WTI-Independent-Directors.pdf",
        },
        {
          subtitle: "Policy on Materiality",
          url: "/Content/WTI-Materiality-Policy.pdf",
        },
        {
          subtitle: "Whistle Blower Policy",
          url: "/Content/WTI-Whistle-Blower-Policy.pdf",
        },
        {
          subtitle: "Policy on Prevention of Sexual Harassment",
          url: "/Content/POSH-Policy.pdf",
        },
        {
          subtitle: "Policy on Corporate Social Responsibility",
          url: "/Content/WTI-CSR-Policy-2024.pdf",
        },
        {
          subtitle: "Policy on Familiarization Programme",
          url: "/Content/Familarization-Programme.pdf",
        },
        {
          subtitle: "Code of conduct for Insider Trading & Fair Disclosure",
          url: "/Content/WTI-Code-of-Conduct-and-Fair-Disclosure-Insider-Trading-24-Website.pdf",
        },
        {
          subtitle: "Criteria for making payments to NED",
          url: "/Content/WTI-Criteria-for-making-payment-to-NED-Policy-2024-Website-Update.pdf",
        },
        {
          subtitle: "Policy on Material Subsidiary",
          url: "/Content/WTI-Material-Subsidiary-Policy.pdf",
        },
        {
          subtitle: "Policy on Related party transactions",
          url: "/Content/WTI-RPT-Policy-2024-Website-Update.pdf",
        },
        {
          subtitle: "Policy on UPSI",
          url: "/Content/WTI-UPSI-policy-update.pdf",
        },
      ],
    },
    {
      title: "Investor Contacts",
      field: [
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
      ],
    },
    {
      title: "Shareholder Information",
      field: [
        { subtitle: "Draft Red Herring Prospectus (DRHP)", url: "" },
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
        { subtitle: "Abridged Prospectus", url: "" },
        { subtitle: "Post Issue Advertisement", url: "" },
      ],
    },
    {
      title: "Board of Directors and Board Committees",
      field: [
        { subtitle: "Draft Red Herring Prospectus (DRHP)", url: "" },
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
        { subtitle: "Abridged Prospectus", url: "" },
        { subtitle: "Post Issue Advertisement", url: "" },
      ],
    },
    {
      title: "Disclosures Under Regulation 46 of the LODR",
      field: [
        { subtitle: "Draft Red Herring Prospectus (DRHP)", url: "" },
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
        { subtitle: "Abridged Prospectus", url: "" },
        { subtitle: "Post Issue Advertisement", url: "" },
      ],
    },
    {
      title: "Investor Updates",
      title: "Investor Updates",
      field: [
        { subtitle: "Draft Red Herring Prospectus (DRHP)", url: "" },
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
        { subtitle: "Abridged Prospectus", url: "" },
        { subtitle: "Post Issue Advertisement", url: "" },
      ],
    },
    {
      title: "Corporate Governance",
      field: [
        { subtitle: "Draft Red Herring Prospectus (DRHP)", url: "" },
        { subtitle: "Addendum to DRHP", url: "" },
        { subtitle: "Red Herring Prospectus (RHP)", url: "" },
        { subtitle: "Addendum to RHP", url: "" },
        { subtitle: "Abridged Prospectus", url: "" },
        { subtitle: "Post Issue Advertisement", url: "" },
      ],
    },
  ];

  const boardOfDirectors = [
    {
      srNo: 1,
      name: "Vivek Laroia",
      din: "02534740",
      category: "Executive",
      designation: "Managing Director",
    },
    {
      srNo: 2,
      name: "Hema Bisht",
      din: "02534803",
      category: "Non-Executive",
      designation: "Director",
    },
    {
      srNo: 3,
      name: "Manish Kumar Sharma",
      din: "07541303",
      category: "Executive",
      designation: "Whole Time Director",
    },
    {
      srNo: 4,
      name: "Janardan Prasad Pandey",
      din: "06523687",
      category: "Non-Executive",
      designation: "Independent Director",
    },
    {
      srNo: 5,
      name: "Minakshi Mahajan",
      din: "010307235",
      category: "Non-Executive",
      designation: "Independent Director",
    },
    {
      srNo: 6,
      name: "Akhilesh Agarwal",
      din: "00918838",
      category: "Non-Executive",
      designation: "Independent Director",
    },
    {
      srNo: 7,
      name: "Ashok Vashist",
      din: "-",
      category: "-",
      designation: "Chief Executive Officer",
    },
    {
      srNo: 8,
      name: "Sameep Mittal",
      din: "-",
      category: "-",
      designation: "Chief Financial Officer",
    },
    {
      srNo: 9,
      name: "Shivani Rastogi",
      din: "-",
      category: "-",
      designation: "Company Secretary & Compliance Officer",
    },
  ];

  const auditCommittee = [
    {
      srNo: 1,
      name: "Mr. Janardan Prasad Pandey",
      din: "06523687",
      role: "Chairperson",
      category: "Non-Executive Director",
    },
    {
      srNo: 2,
      name: "Ms. Minakshi Mahajan",
      din: "010307235",
      role: "Member",
      category: "Non-Executive Director",
    },
    {
      srNo: 3,
      name: "Mr. Vivek Laroia",
      din: "02534740",
      role: "Member",
      category: "Executive Director",
    },
  ];

  const nominationCommittee = [
    {
      srNo: 1,
      name: "Mr. Akhilesh Agarwal",
      din: "00918838",
      role: "Chairperson",
      category: "Non-Executive Director",
    },
    {
      srNo: 2,
      name: "Mr. Janardan Prasad Pandey",
      din: "06523687",
      role: "Member",
      category: "Non-Executive Director",
    },
    {
      srNo: 3,
      name: "Ms. Hema Bisht",
      din: "02534803",
      role: "Member",
      category: "Non-Executive Director",
    },
  ];

  const stakeholdersCommittee = [
    {
      srNo: 1,
      name: "Ms. Minakshi Mahajan",
      din: "010307235",
      role: "Chairperson",
      category: "Non-Executive Director",
    },
    {
      srNo: 2,
      name: "Mr. Janardan Prasad Pandey",
      din: "06523687",
      role: "Member",
      category: "Non-Executive Director",
    },
    {
      srNo: 3,
      name: "Mr. Akhilesh Agarwal",
      din: "00918838",
      role: "Member",
      category: "Non-Executive Director",
    },
  ];
  const companyDetails = [
    { key: "CIN", value: "L63090DL2009PLC189594" },
    { key: "Company Name", value: "WISE TRAVEL INDIA LIMITED" },
    { key: "ROC Name", value: "ROC Delhi" },
    { key: "Date of Incorporation", value: "22/04/2009" },
    { key: "Email Id", value: "cs@wti.co.in" },
    {
      key: "Registered Address",
      value:
        "D-21, Corporate Park, 3rd Floor Near Sector-8 Metro Station Sector-21, Dwarka, South West Delhi New Delhi, Delhi, India, 110075",
    },
    { key: "Listed in Stock Exchange(s) (Y/N)", value: "Yes" },
  ];
  const bgBannerImage = {
    backgroundImage: `url(${InvestBanner.src})`,
  };
  return (
    <div className=" mx-auto bg-[#EDEDF3] w-full">
      <div
        className="relative h-[240px] w-full bg-cover "
        style={bgBannerImage}
      >
        <h1 className="text-center font-bold text-white text-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          Investor-Corner
        </h1>
        {/* <img src={InvestBanner.src} alt="" className="h-fit w-full bg-cover" /> */}
      </div>
      <Container>
        <div className="py-[60px]">
          <Box
            sx={{
              display: "flex",
            }}
          >
            <Tabs
              orientation="vertical"
              variant="scrollable"
              className="w-[320px] h-fit p-4 bg-white rounded-[12px]  mr-10 sticky"
              value={value}
              onChange={handleChange}
              aria-label="Vertical tabs example"
              TabIndicatorProps={{
                style: {
                  display: "none", // Hides the default blue line
                },
              }}
            >
              {data.map((item, i, arr) => (
                <Tab
                  // label={item.title}
                  {...a11yProps(i)}
                  key={i}
                  disableRipple
                  label={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      <h2 style={{ textAlign: "left", flex: 1 }}>
                        {item.title}
                      </h2>
                      {value === i && (
                        <ArrowRightIcon style={{ color: "#7878FF" }} />
                      )}
                    </div>
                  }
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    textAlign: "left", // Ensures text alignment for the Tab
                    alignItems: "flex-start", // Aligns the content to the start
                    justifyContent: "flex-end", // Ensures proper alignment horizontally
                    color: value === i ? "#7878FF" : "#5E5E5E",
                    paddingLeft: 0.5, // Optional: Remove padding if needed
                    paddingRight: 0.5,
                    borderBottom:
                      i != arr.length - 1 ? "0.5px solid #E5E5E5" : "",
                    "&.Mui-selected": {
                      color: "#7878FF",
                    },
                    textTransform: "capitalize",
                  }}
                />
              ))}
            </Tabs>
            {/* IPO */}
            <TabPanel value={value} index={0}>
              {data[0]?.field.map((item, i, arr) => (
                <div
                  key={i}
                  className="flex flex-col w-full gap-2 items-center  "
                >
                  <div className="flex items-center w-full gap-2 justify-between">
                    <h3 className="text-[#7878FF] font-medium">
                      {item.subtitle}
                    </h3>
                    <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                      <Link
                        href={item.url}
                        className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                      >
                        <IoEyeOutline size={20} /> View
                      </Link>
                    </p>
                  </div>
                  {i != arr.length - 1 && (
                    <span className="border border-[#E5E5E5] w-full mb-2"></span>
                  )}
                </div>
              ))}
            </TabPanel>
            {/* Polices */}
            <TabPanel value={value} index={1}>
              {data[1]?.field.map((item, i, arr) => (
                <div
                  key={i}
                  className="flex flex-col w-full gap-2 items-center my-2 "
                >
                  <div className="flex items-center w-full gap-2 justify-between">
                    <h3 className="text-[#7878FF] font-medium">
                      {item.subtitle}
                    </h3>
                    <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                      <Link
                        href={item.url}
                        className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                      >
                        <IoEyeOutline size={20} /> View
                      </Link>
                    </p>
                  </div>
                  {i != arr.length - 1 && (
                    <span className="border border-[#E5E5E5] w-full mb-2"></span>
                  )}
                </div>
              ))}
            </TabPanel>
            {/* contact */}
            <TabPanel value={value} index={2}>
              <div>
                <h3 className="text-[#7878FF] font-semibold text-[18px]">
                  Ms. Shivani Rastogi
                </h3>
                <p className="text-[#333] font-medium ">
                  Company Secretary & Compliance Officer
                </p>
                <p className="text-[#7a7a7a] font-medium text-[14px]">
                  Email: cs@wti.co.in
                </p>
                <p className="text-[#7a7a7a] font-medium text-[14px]">
                  Tel. No.: +91-11-45434542
                </p>

                <div className="inline-block border-t  w-full h-[0.5px] bg-black my-2"></div>
                <h3 className="text-[#7878FF] font-semibold text-[18px] mt-2">
                  Mr. Punit Kumar Mittal
                </h3>

                <p className="text-[#333]  font-semibold text-[18px] mt-1">
                  Registrar To The Issue{" "}
                  <span className="inline-block w-[24px] bg-black h-[2px]"></span>
                </p>

                <p className="text-[#333] font-medium">
                  Beetal Financial & Computer Services (P) Limited
                </p>

                <p className="text-[#7a7a7a] font-medium text-[14px]">
                  Tel. No.: 011-29961281-83/26051061/26051064
                </p>
                <p className="text-[#7a7a7a] font-medium text-[14px]">
                  Email: beetal@beetalfinancial.com / beetalrta@gmail.com
                </p>
              </div>
            </TabPanel>
            {/* Share Information */}
            <TabPanel value={value} index={3}>
              <div className="flex flex-col">
                <Accordion
                  expanded={true}
                  sx={{
                    "&.MuiAccordion-root": {
                      borderRadius: "12px", // Apply border-radius to root element
                      // marginBottom: "16px", // Add margin for spacing between accordions
                      boxShadow: "none", // Remove all shadows
                      border: "none", // Remove borders

                      "&.Mui-expanded": {
                        borderRadius: "12px", // Keep rounded even when expanded
                        // boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
                      },
                    },
                    "&:before": {
                      display: "none", // This removes the underline
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <span className="text-[#333] font-medium">
                      Investors Complaint Redressal
                    </span>
                  </AccordionSummary>
                  <AccordionDetails>
                    <div className="flex flex-col w-full gap-2 items-center">
                      <div className="flex items-center w-full gap-2 justify-between">
                        <p className="text-[#7878FF] font-medium">
                          SEBI Circular
                        </p>
                        <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                          <Link
                            href={"/Content/SEBI_Complaint_Rederessal.pdf"}
                            className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                          >
                            <IoEyeOutline size={20} /> View
                          </Link>
                        </p>
                      </div>
                    </div>
                  </AccordionDetails>
                </Accordion>
                <div className="inline-block border-t  w-[96%] mx-auto h-[0.5px] bg-black"></div>
              </div>
            </TabPanel>
            {/* board of directors */}
            <TabPanel value={value} index={4}>
              <div style={{ padding: "20px" }}>
                <RenderTable
                  title="Composition of Board of Directors / KMP"
                  data={boardOfDirectors}
                  columns={[
                    "SR. No.",
                    "Name",
                    "DIN",
                    "Category",
                    "Designation",
                  ]}
                />
                <RenderTable
                  title="Composition of Audit Committee"
                  data={auditCommittee}
                  columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
                />
                <RenderTable
                  title="Composition of Nomination and Remuneration Committee"
                  data={nominationCommittee}
                  columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
                />
                <RenderTable
                  title="Composition of Stakeholder's Relationship Committee"
                  data={stakeholdersCommittee}
                  columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
                />
              </div>
            </TabPanel>
            {/* Disclose */}
            <TabPanel value={value} index={5}>
              <div>
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow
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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h2>Financials</h2>
                    </AccordionSummary>
                    <AccordionDetails>
                      <>
                        <div className="mt-3">
                          {[
                            {
                              title: "2024-2025",
                              fields: [
                                {
                                  subtitle: "Mar 25",
                                  url: "/Content/WTIL_Financials_31-03-2025.pdf",
                                },
                                {
                                  subtitle: "Sept 24",
                                  url: "/Content/3.FR_14112024170801.pdf",
                                },
                              ],
                            },
                          ].map((item, i) => (
                            <Accordion
                              key={i}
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
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls="panel1-content"
                                id="panel1-header"
                              >
                                <h3>{item.title}</h3>{" "}
                              </AccordionSummary>
                              <AccordionDetails>
                                {[...item.fields].map((ele, idx, arr) => {
                                  return (
                                    <div
                                      className="flex flex-col w-full gap-2 items-center"
                                      key={idx}
                                    >
                                      <div className="flex items-center w-full gap-2 justify-between">
                                        <h4 className="text-[#7878FF] font-medium">
                                          {ele.subtitle}
                                        </h4>
                                        <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                          <Link
                                            href={ele.url}
                                            className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                          >
                                            <IoEyeOutline size={20} /> View
                                          </Link>
                                        </p>
                                      </div>
                                      {idx != arr.length - 1 && (
                                        <span className="border border-[#E5E5E5] w-full mb-2"></span>
                                      )}
                                    </div>
                                  );
                                })}
                              </AccordionDetails>
                            </Accordion>
                          ))}
                        </div>
                      </>
                      {[
                        {
                          subtitle: "2023-2024",
                          url: "/Content/WTI-Financial-Statement-2024.pdf",
                        },
                        {
                          subtitle: "2022-2023",
                          url: "/Content/WTI-Financial-Statement-2023.pdf",
                        },
                        {
                          subtitle: "2021-2022",
                          url: "/Content/WTI-Financial-Statement-2022.pdf",
                        },
                        {
                          subtitle: "2020-2021",
                          url: "/Content/WTI-Financial-Statement-2021.pdf",
                        },
                      ].map((item, i, arr) => {
                        return (
                          <div
                            className="flex flex-col w-full gap-2 items-center"
                            key={i}
                          >
                            <div className="flex items-center w-full gap-2 justify-between">
                              <h4 className="text-[#7878FF] font-medium">
                                {item.subtitle}
                              </h4>
                              <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                <Link
                                  href={item.url}
                                  className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                >
                                  <IoEyeOutline size={20} /> View
                                </Link>
                              </p>
                            </div>
                            {i != arr.length - 1 && (
                              <span className="border border-[#E5E5E5] w-full mb-2"></span>
                            )}
                          </div>
                        );
                      })}
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                {/*  */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h3>Annual reports</h3>
                    </AccordionSummary>
                    <AccordionDetails>
                      {[
                        {
                          subtitle: "2023-2024",
                          url: "/Content/WTI-Annual-Report-2024.pdf",
                        },
                        {
                          subtitle: "2022-2023",
                          url: "/Content/WTI-Annual-Report-2023.pdf",
                        },
                        {
                          subtitle: "2021-2022",
                          url: "/Content/WTI-Annual-Report-2022.pdf",
                        },
                        {
                          subtitle: "2020-2021",
                          url: "/Content/WTI-Annual-Repot-2021.pdf",
                        },
                      ].map((item, i, arr) => {
                        return (
                          <div
                            className="flex flex-col w-full gap-2 items-center"
                            key={i}
                          >
                            <div className="flex items-center w-full gap-2 justify-between">
                              <h4 className="text-[#7878FF] font-medium">
                                {item.subtitle}
                              </h4>
                              <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                <Link
                                  href={item.url}
                                  className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                >
                                  <IoEyeOutline size={20} /> View
                                </Link>
                              </p>
                            </div>
                            {i != arr.length - 1 && (
                              <span className="border border-[#E5E5E5] w-full mb-2"></span>
                            )}
                          </div>
                        );
                      })}
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      Email address for grievance redressal
                    </AccordionSummary>
                    <AccordionDetails>
                      <div>
                        <p className="text-[#7878FF] font-semibold text-[14px]">
                          Ms. Shivani Rastogi
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Company Secretary & Compliance Officer
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Email: cs@wti.co.in
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Tel. No.: +91-11-45434542
                        </p>
                        <br />
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          REGISTRAR TO THE ISSUE
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Beetal Financial & Computer Services (P) Limited
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Mr. Punit Kumar Mittal
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Tel. No.: 011-29961281-83/26051061/26051064
                        </p>
                        <p className="text-[14px] text-[#7878FF] font-semibold">
                          Email: beetal@beetalfinancial.com /
                          beetalrta@gmail.com
                        </p>
                      </div>
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                {/* Company Profile */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h4>Company Profile</h4>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Accordion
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
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1-content"
                          id="panel1-header"
                        >
                          Company Information
                        </AccordionSummary>
                        <AccordionDetails>
                          <div>
                            <TableContainer
                              component={Paper}
                              style={{ margin: "20px auto", maxWidth: "800px" }}
                            >
                              <Table>
                                <TableBody>
                                  {companyDetails.map((detail, index) => (
                                    <TableRow key={index}>
                                      <TableCell
                                        style={{
                                          fontWeight: "bold",
                                          width: "40%",
                                        }}
                                      >
                                        {detail.key}
                                      </TableCell>
                                      <TableCell>{detail.value}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </div>
                        </AccordionDetails>
                      </Accordion>
                      <div className="flex flex-col gap-2 items-center mx-2 ">
                        <div className="flex items-center w-full gap-2 justify-between">
                          <h4 className="text-[#7878FF] font-medium">
                            Details of Business
                          </h4>
                          <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                            <Link
                              href={"/"}
                              className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                            >
                              <IoEyeOutline size={20} /> View
                            </Link>
                          </p>
                        </div>
                      </div>
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                {/* Notice of Annual General Meeting */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <h3>Notice of Annual General Meeting</h3>
                    </AccordionSummary>
                    <AccordionDetails>
                      <div className="flex flex-col gap-2 items-center mx-2 ">
                        <div className="flex items-center w-full gap-2 justify-between">
                          <h4 className="text-[#7878FF] font-medium">
                            2023-2024
                          </h4>
                          <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                            <Link
                              href={"/Content/WTI_AGM_Notice_2024.pdf"}
                              className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                            >
                              <IoEyeOutline size={20} /> View
                            </Link>
                          </p>
                        </div>
                      </div>
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
              </div>
            </TabPanel>
            {/* Inverstor Updates */}
            <TabPanel value={value} index={6}>
              <div className="flex flex-col">
                <Accordion
                  expanded={true}
                  sx={{
                    "&.MuiAccordion-root": {
                      borderRadius: "12px", // Apply border-radius to root element
                      marginBottom: "16px", // Add margin for spacing between accordions
                      borderRadius: "12px", // Rounded corners
                      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow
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
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <h3 className="text-[#333] font-medium">2025-2026</h3>
                  </AccordionSummary>
                  <AccordionDetails>
                    {[
                      {
                        subtitle: "Investor Updates",
                        url: "/Content/WTI_Investor Presentation_20-05-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Intimation",
                        url: "/Content/WTIL_Concall Call Investor Earning_05-06-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: `${baseUrl.baseUrl}/global/app/v1/aws/getImage/investorscorner/WTI_Audio_H2FY25.mp3`,
                    
                      },
                    ].map((item, i, arr) => {
                      return (
                        <div
                          className="flex flex-col w-full gap-2 items-center"
                          key={i}
                        >
                          <div className="flex items-center w-full gap-2 justify-between">
                            <h4 className="text-[#7878FF] font-medium">
                              {item.subtitle}
                            </h4>
                            <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                              <Link
                                href={item.url}
                                className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                              >
                                <IoEyeOutline size={20} /> View
                              </Link>
                            </p>
                          </div>
                          {i != arr.length - 1 && (
                            <span className="border border-[#E5E5E5] w-full mb-2"></span>
                          )}
                        </div>
                      );
                    })}
                  </AccordionDetails>
                </Accordion>
                <Accordion
                  // expanded={true}
                  sx={{
                    "&.MuiAccordion-root": {
                      borderRadius: "12px", // Apply border-radius to root element
                      marginBottom: "16px", // Add margin for spacing between accordions
                      borderRadius: "12px", // Rounded corners
                      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow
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
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <h3 className="text-[#333] font-medium">2024-25</h3>
                  </AccordionSummary>
                  <AccordionDetails>
                    {[
                      {
                        subtitle: "Investor Presentation",
                        url: "/Content/Investor_Presentation_fy24.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: "/Content/WTI_Link_Recording_12-06-2024.pdf",
                      },
                      {
                        subtitle: "Transcript",
                        url: "/Content/Transcript.pdf",
                      },
                    ].map((item, i, arr) => {
                      return (
                        <div
                          className="flex flex-col w-full gap-2 items-center"
                          key={i}
                        >
                          <div className="flex items-center w-full gap-2 justify-between">
                            <h4 className="text-[#7878FF] font-medium">
                              {item.subtitle}
                            </h4>
                            <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                              <Link
                                href={item.url}
                                className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                              >
                                <IoEyeOutline size={20} /> View
                              </Link>
                            </p>
                          </div>
                          {i != arr.length - 1 && (
                            <span className="border border-[#E5E5E5] w-full mb-2"></span>
                          )}
                        </div>
                      );
                    })}
                  </AccordionDetails>
                </Accordion>
              </div>
            </TabPanel>
            <TabPanel value={value} index={7}>
              <div className="">
                {/* General meeting */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow
                        "&.Mui-expanded": {
                          borderRadius: "12px", // Keep rounded even when expanded
                          boxShadow: "none", // Shadow when expanded (optional)
                        },
                      },
                      "&:before": {
                        display: "none", // This removes the underline
                      },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h2 className="text-[#7878FF] font-bold">
                        General Meeting
                      </h2>
                    </AccordionSummary>
                    <AccordionDetails>
                      {/* FY 23-24 */}
                      <Accordion
                        sx={{
                          "&.MuiAccordion-root": {
                            borderRadius: "12px", // Apply border-radius to root element
                            marginBottom: "16px", // Add margin for spacing between accordions
                            borderRadius: "12px", // Rounded corners
                            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow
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
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1-content"
                          id="panel1-header"
                        >
                          <h3>FY 23-24</h3>
                        </AccordionSummary>
                        <AccordionDetails>
                          {[
                            {
                              subtitle: "Notice of AGM",
                              url: "/Content/WTI_AGM_Notice_2024.pdf",
                            },
                            {
                              subtitle: "Proceedings of AGM",
                              url: "/Content/WTICAB_WTIPROCEEDINGSOFAGM_organized.pdf",
                            },
                            {
                              subtitle: "Scrutinizers Report",
                              url: "/Content/WTISCRUTINIZERREPORT2024.pdf",
                            },
                            {
                              subtitle: "Voting Result",
                              url: "/Content/WTICAB_Voting_Result.pdf",
                            },
                            {
                              subtitle: "Draft MGT-7",
                              url: "/Content/Form_MGT.pdf",
                            },
                          ].map((item, i, arr) => {
                            return (
                              <div
                                className="flex flex-col w-full gap-2 items-center"
                                key={i}
                              >
                                <div className="flex items-center w-full gap-2 justify-between">
                                  <h4 className="text-[#7878FF] font-medium">
                                    {item.subtitle}
                                  </h4>
                                  <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                    <Link
                                      href={item.url}
                                      className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                    >
                                      <IoEyeOutline size={20} /> View
                                    </Link>
                                  </p>
                                </div>
                                {i != arr.length - 1 && (
                                  <span className="border border-[#E5E5E5] w-full mb-2"></span>
                                )}
                              </div>
                            );
                          })}
                        </AccordionDetails>
                      </Accordion>
                      {/* MGT 7 */}
                      <div className="flex items-center w-full gap-2 justify-between">
                        <h4 className="text-[#7878FF] font-medium">MGT 7</h4>
                        <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                          <Link
                            href={
                              "/Content/4.Form_MGT_7_Wise travel India Limited.pdf"
                            }
                            className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                          >
                            <IoEyeOutline size={20} /> View
                          </Link>
                        </p>
                      </div>
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                {/* Board Meeting */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h2 className="text-[#7878FF] font-bold">
                        Board Meeting
                      </h2>
                    </AccordionSummary>
                    <AccordionDetails>
                      {[
                        {
                          title: "28-05-2024",
                          fields: [
                            {
                              subtitle: "Notice of board meeting",
                              url: "/Content/6.WTIBMINTIMATION280524.pdf",
                            },
                            {
                              subtitle: "Outcome of board meeting",
                              url: "/Content/WTICAB_28052024181253_bmfinal.pdf",
                            },
                          ],
                        },
                        {
                          title: " 29-08-2024 ",
                          fields: [
                            // {
                            //   subtitle: "Notice of board meeting",
                            //   url: "/Content/WTICAB_28052024181253_bmfinal.pdf",
                            // },
                            {
                              subtitle: "Outcome of board meeting",
                              url: "/Content/WTICAB_29082024163803_WTIOutcomeofBM290824.pdf",
                            },
                          ],
                        },
                        {
                          title: "14-11-2024",
                          fields: [
                            // {
                            //   subtitle: "Notice of board meeting",
                            //   url: "/Content/WTICAB_28052024181253_bmfinal.pdf",
                            // },
                            {
                              subtitle: "Outcome of board meeting",
                              url: "/Content/WTICAB_14112024171701_frr.pdf",
                            },
                          ],
                        },
                        {
                          title: "15-01-2025",
                          fields: [
                            {
                              subtitle: "Notice of board meeting",
                              url: "/Content/7.WTI_BM_Intimation_14112024.pdf",
                            },
                            {
                              subtitle: "Outcome of board meeting",
                              url: "/Content/5.WTIIPO_15012025143249_WTIBMOUTCOME15012025.pdf",
                            },
                          ],
                        },
                      ].map((item, i) => (
                        <Accordion
                          key={i}
                          sx={{
                            "&.MuiAccordion-root": {
                              borderRadius: "12px", // Apply border-radius to root element
                              marginBottom: "16px", // Add margin for spacing between accordions
                              borderRadius: "12px", // Rounded corners
                              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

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
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1-content"
                            id="panel1-header"
                          >
                            <h3>{item.title}</h3>{" "}
                          </AccordionSummary>
                          <AccordionDetails>
                            {[...item.fields].map((ele, idx, arr) => {
                              return (
                                <div
                                  className="flex flex-col w-full gap-2 items-center"
                                  key={idx}
                                >
                                  <div className="flex items-center w-full gap-2 justify-between">
                                    <h4 className="text-[#7878FF] font-medium">
                                      {ele.subtitle}
                                    </h4>
                                    <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                      <Link
                                        href={ele.url}
                                        className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                      >
                                        <IoEyeOutline size={20} /> View
                                      </Link>
                                    </p>
                                  </div>
                                  {idx != arr.length - 1 && (
                                    <span className="border border-[#E5E5E5] w-full mb-2"></span>
                                  )}
                                </div>
                              );
                            })}
                          </AccordionDetails>
                        </Accordion>
                      ))}
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t -mt-3  w-[96%] mx-auto h-[0.5px] bg-black"></div>
                </div>
                {/* shareholder pattern */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h2 className="text-[#7878FF] font-bold">
                        Shareholding Pattern
                      </h2>
                    </AccordionSummary>
                    <AccordionDetails>
                      <div className="mx-2">
                        {[
                          {
                            subtitle: "FY 23-24",
                            url: "/Content/SHP_31-03-2024.pdf",
                          },
                        ].map((ele, idx, arr) => {
                          return (
                            <div
                              className="flex flex-col w-full gap-2 items-center"
                              key={idx}
                            >
                              <div className="flex items-center w-full gap-2 justify-between">
                                <h3 className="text-[#7878FF] font-medium">
                                  {ele.subtitle}
                                </h3>
                                <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                  <Link
                                    href={ele.url}
                                    className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                  >
                                    <IoEyeOutline size={20} /> View
                                  </Link>
                                </p>
                              </div>
                              {idx != arr.length - 1 && (
                                <span className="border border-[#E5E5E5] w-full mb-2"></span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-3">
                        {[
                          {
                            title: "FY 24-25",
                            fields: [
                              {
                                subtitle: "Sep. 24",
                                url: "/Content/WTI_SHP%20Report_30-09-2024.html",
                              },
                              {
                                subtitle: "Mar. 25",
                                url: "",
                              },
                            ],
                          },
                        ].map((item, i) => (
                          <Accordion
                            key={i}
                            sx={{
                              "&.MuiAccordion-root": {
                                borderRadius: "12px", // Apply border-radius to root element
                                marginBottom: "16px", // Add margin for spacing between accordions
                                borderRadius: "12px", // Rounded corners
                                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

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
                              expandIcon={<ExpandMoreIcon />}
                              aria-controls="panel1-content"
                              id="panel1-header"
                            >
                              <h3>{item.title}</h3>
                            </AccordionSummary>
                            <AccordionDetails>
                              {[...item.fields].map((ele, idx, arr) => {
                                return (
                                  <div
                                    className="flex flex-col w-full gap-2 items-center"
                                    key={idx}
                                  >
                                    <div className="flex items-center w-full gap-2 justify-between">
                                      <h4 className="text-[#7878FF] font-medium">
                                        {ele.subtitle}
                                      </h4>
                                      <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                        <Link
                                          href={ele.url}
                                          className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                        >
                                          <IoEyeOutline size={20} /> View
                                        </Link>
                                      </p>
                                    </div>
                                    {idx != arr.length - 1 && (
                                      <span className="border border-[#E5E5E5] w-full mb-2"></span>
                                    )}
                                  </div>
                                );
                              })}
                            </AccordionDetails>
                          </Accordion>
                        ))}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t  w-[96%] mx-auto h-[0.5px] bg-black -mt-3"></div>
                </div>
                {/* Stock Exchange Announcement */}
                <div className="flex flex-col">
                  <Accordion
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "none", // Rounded corners
                        boxShadow: "none", // Apply a custom shadow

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
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <h3 className="text-[#7878FF] font-bold">
                        Stock Exchange Announcement
                      </h3>
                    </AccordionSummary>
                    <AccordionDetails>
                      {[
                        {
                          title: "FY 23-24",
                          fields: [
                            {
                              subtitle: "Closure of Trading Window",
                              url: "/Content/Wti_closure_of_trading_window.pdf",
                            },
                          ],
                        },
                        {
                          title: "FY 24-25",
                          fields: [
                            {
                              subtitle: "Closure of Trading Window",
                              url: "/Content/WTICAB_WTICLOSUREOFTRADINGWINDOW.pdf",
                            },
                          ],
                        },
                      ].map((item, i) => (
                        <Accordion
                          key={i}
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
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1-content"
                            id="panel1-header"
                          >
                            <h3>{item.title}</h3>{" "}
                          </AccordionSummary>
                          <AccordionDetails>
                            {[...item.fields].map((ele, idx, arr) => {
                              return (
                                <div
                                  className="flex flex-col w-full gap-2 items-center"
                                  key={idx}
                                >
                                  <div className="flex items-center w-full gap-2 justify-between">
                                    <h4 className="text-[#7878FF] font-medium">
                                      {ele.subtitle}
                                    </h4>
                                    <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                      <Link
                                        href={ele.url}
                                        className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                      >
                                        <IoEyeOutline size={20} /> View
                                      </Link>
                                    </p>
                                  </div>
                                  {idx != arr.length - 1 && (
                                    <span className="border border-[#E5E5E5] w-full mb-2"></span>
                                  )}
                                </div>
                              );
                            })}
                          </AccordionDetails>
                        </Accordion>
                      ))}
                    </AccordionDetails>
                  </Accordion>
                  <div className="inline-block border-t  w-[96%] mx-auto h-[0.5px] bg-black -mt-3"></div>
                </div>
              </div>
            </TabPanel>
          </Box>
        </div>
      </Container>

      {/* <Container>
          <div className=" flex gap-10 justify-between mt-16 w-full">
            <div className="flex flex-col items-center gap-5 bg-white py-10 px-8 rounded-[20px] w-fit">
              {data.map((item, i, arr) => {
                return (
                  <div key={i} className="flex flex-col w-full gap-2">
                    <p
                      className={`${
                        i == indexValue ? "text-[#7878FF]" : "text-[#5E5E5E]"
                      } font-semibold cursor-pointer`}
                      onClick={() => setIndexValue(i)}
                    >
                      {item.title}
                    </p>
                    {i != arr.length - 1 && (
                      <span className="border border-[#E5E5E5] w-full"></span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col items-center gap-5 bg-white py-10 px-8 rounded-[20px] w-full">
              {data[indexValue]?.field.map((item, i, arr) => {
                return (
                  <div key={i} className="flex flex-col w-full gap-2 ">
                    <div className="flex items-center w-full gap-2 justify-between">
                      <p className="text-[#7878FF] font-medium">
                        {item.subtitle}
                      </p>
                      <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                        <button className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center">
                          <IoEyeOutline size={20} /> View
                        </button>
                        <button className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center">
                          <MdOutlineFileDownload size={20} /> Download
                        </button>
                      </p>
                    </div>
                    {i != arr.length - 1 && (
                      <span className="border border-[#E5E5E5] w-full "></span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container> */}
    </div>
  );
};

const RenderTable = ({ title, data, columns }) => (
  <TableContainer
    //  component={Paper}
    style={{ marginBottom: "20px" }}
    className="bg-gray-100 rounded-[12px]"
  >
    <Typography variant="h2" style={{ padding: "10px", fontSize: "20px" }}>
      {title}
    </Typography>
    <Table>
      <TableHead>
        <TableRow>
          {columns.map((col, index) => (
            <TableCell key={index}>{col}</TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row, index) => (
          <TableRow key={index}>
            {Object.values(row).map((value, idx) => (
              <TableCell key={idx} className="text-center">
                {value}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default InverstorCorner;
