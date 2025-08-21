// "use client";
// import React, { useState, useEffect } from "react";
// import axiosInstance from "@/service/axiosInstance";
// import { useRouter } from "next/navigation";
// import Container from "@/components/Container/Container";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import { useSearchParams } from "next/navigation";

// const ApplyForm = () => {
//   const searchParams = useSearchParams();
//   const title = searchParams.get("title");
//   const jobId = searchParams.get("id");
//   const router = useRouter();

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     countryCode: "",
//     phoneNumber: "",
//     linkedIn: "",
//     gender: "",
//     position: "",
//     location: "",
//     resume: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [resumeUrl, setResumeUrl] = useState("");

//   useEffect(() => {
//     if (jobId) {
//       setFormData((prev) => ({ ...prev, jobId }));
//     }
//   }, [jobId]);

//   useEffect(() => {
//     if (submitted) {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//       const timer = setTimeout(() => {
//         router.push("/career");
//       }, 10000);
//       return () => clearTimeout(timer);
//     }
//   }, [submitted, router]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let tempErrors = { ...errors };

//     // Validation for firstName, lastName, and position (only alphabets)
//     if (["firstName", "lastName", "position"].includes(name)) {
//       if (!/^[A-Za-z\s]*$/.test(value)) {
//         tempErrors[name] = "Only alphabets allowed";
//       } else {
//         delete tempErrors[name]; // Remove error when valid
//       }
//     }

//     // Email validation (must be Gmail or any .com domain)
//     if (name === "email") {
//       const emailPattern = /^[^\s@]+@(?:gmail\.com|[a-zA-Z0-9.-]+\.(com))$/;
//       if (!emailPattern.test(value)) {
//         tempErrors.email =
//           "Invalid email format (must be Gmail or .com domain)";
//       } else {
//         delete tempErrors.email;
//       }
//     }
//     if (name === "gender") {
//       if (value === "") {
//         tempErrors.gender = "Please select a gender";
//       } else {
//         delete tempErrors.gender;
//       }
//     }

//     setFormData({ ...formData, [name]: value });
//     setErrors(tempErrors);
//   };

//   const handlePhoneChange = (value, country) => {
//     const countryCode = `+${country.dialCode}`;
//     // Extract numbers only (ignoring non-digit characters)
//     let cleanValue = value.replace(/\D/g, "");

//     // Remove country code if it's at the beginning
//     if (cleanValue.startsWith(country.dialCode)) {
//       cleanValue = cleanValue.slice(country.dialCode.length);
//     }

//     // Ensure exactly 10 digits (excluding country code)
//     if (cleanValue.length > 10) return; // Prevent entering more than 10 digits

//     if (cleanValue.length === 10) {
//       setErrors((prev) => ({ ...prev, phoneNumber: false }));
//     } else {
//       setErrors((prev) => ({
//         ...prev,
//         phoneNumber: "Phone number must be exactly 10 digits",
//       }));
//     }
//     // Update the form data
//     setFormData({
//       ...formData,
//       phoneNumber: cleanValue,
//       countryCode,
//     });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];

//     if (!file) return;

//     // Check file type
//     if (file.type !== "application/pdf") {
//       setErrors((prevErrors) => ({
//         ...prevErrors,
//         resume: "Only PDF files are allowed",
//       }));
//       return;
//     }

//     // Check file size (max 5MB)
//     if (file.size > 5 * 1024 * 1024) {
//       setErrors((prevErrors) => ({
//         ...prevErrors,
//         resume: "File size must be less than 5MB",
//       }));
//       return;
//     }

//     setFormData({ ...formData, resume: file });
//     setErrors((prevErrors) => ({ ...prevErrors, resume: false }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     let tempErrors = {};

//     // Add pattern validation
//     const validations = {
//       firstName: /^[A-Za-z\s]+$/,
//       lastName: /^[A-Za-z\s]+$/,
//       position: /^[A-Za-z\s]+$/,
//     };

//     Object.keys(formData).forEach((key) => {
//       // Required check
//       if (!formData[key] && key !== "linkedIn") {
//         tempErrors[key] = "This field is required";
//       }

//       // Pattern validation
//       if (validations[key] && !validations[key].test(formData[key])) {
//         tempErrors[key] = "Only alphabets are allowed";
//       }
//     });

//     if (!jobId) {
//       tempErrors.jobId = "Job ID is missing";
//     }

//     setErrors(tempErrors);

//     if (Object.keys(tempErrors).length === 0) {
//       const formDataToSend = new FormData();
//       formDataToSend.append("firstName", formData.firstName);
//       formDataToSend.append("lastName", formData.lastName);
//       formDataToSend.append("email", formData.email);
//       formDataToSend.append("phoneNumber", formData.phoneNumber);
//       formDataToSend.append("linkedIn", formData.linkedIn);
//       formDataToSend.append("gender", formData.gender);
//       formDataToSend.append("position", formData.position);
//       formDataToSend.append("location", formData.location);
//       formDataToSend.append("resume", formData.resume);
//       formDataToSend.append("countryCode", formData.countryCode);

//       try {
//         const response = await axiosInstance.post(
//           `http://localhost:3000/global/app/v1/careers/application/${jobId}`,
//           formDataToSend,
//           {
//             headers: {
//               "Content-Type": "multipart/form-data",
//             },
//           }
//         );

//         if (response.status === 201) {
//           setSubmitted(true);
//           setResumeUrl(response.data.application.resumeUrl);
//         }
//       } catch (error) {
//         console.error(
//           "Error submitting application:",
//           error.response?.data || error.message
//         );
//         alert("Failed to submit application. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     } else {
//       setLoading(false);
//     }
//   };
  
//   return (
//     <Container>
//       <div className="flex justify-center items-center pb-[40px]">
//         <div className="bg-[#fff] mt-[40px] w-full md:w-[80%] mx-[16px] md:mx-[0px] md:mt-[100px] shadow-lg rounded-lg p-[16px] py-[20px] md:p-6">
//         <div className="bg-[#fff] mt-[40px] w-full md:w-[80%] mx-[16px] md:mx-[0px] md:mt-[100px] shadow-lg rounded-lg p-[16px] py-[20px] md:p-6">
//           <h2 className="text-center text-[18px] md:text-[24px] font-semibold text-[#333] mb-6">
//             {`Application Form for ${title}!`}
//           </h2>
//           {submitted ? (
//             <div className="text-center">
//               <p className="text-green-600 text-lg font-semibold">
//                 Form submitted successfully! Redirecting to careers page...
//               </p>
//               {resumeUrl && (
//                 <p className="mt-2">
//                   <a
//                     href={resumeUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 underline"
//                   >
//                     View your submitted resume
//                   </a>
//                 </p>
//               )}
//             </div>
//           ) : (
//             <form
//               className="md:grid grid-cols-1 md:grid-cols-2 gap-[20px]"
//               onSubmit={handleSubmit}
//               encType="multipart/form-data"
//             >
//               {/* Other form fields remain unchanged */}
//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   First Name<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   placeholder="Your first name"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.firstName ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.firstName && (
//                   <p className="text-red-500 text-xs mt-1">
//                     {errors.firstName}
//                   </p>
//                 )}
//               </div>

//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Last Name<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   placeholder="Your last name"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.lastName ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.lastName && (
//                   <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
//                 )}
//               </div>

//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Email<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Your email address"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.email ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.email && (
//                   <p className="text-red-500 text-xs mt-1">{errors.email}</p>
//                 )}
//               </div>

//               <div className="mt-[10px] md:mt-0 ">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Phone Number<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <PhoneInput
//                   country={"in"}
//                   value={formData.phoneNumber?.split("-")[1] || ""}
//                   onChange={handlePhoneChange}
//                   className="!mt-[8px]"
//                   inputClass={`border md:!w-[446px] !w-full !h-[48px] text-[14px] text-[#333] rounded h-[48px] ${
//                     errors.phoneNumber ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.phoneNumber && (
//                   <p className="text-red-500 text-xs mt-1">
//                     {errors.phoneNumber}
//                   </p>
//                 )}
//               </div>

//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   LinkedIn (Optional)
//                 </label>
//                 <input
//                   type="text"
//                   name="linkedIn"
//                   value={formData.linkedIn}
//                   onChange={handleChange}
//                   placeholder="Paste your LinkedIn profile URL here"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.linkedIn ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//               </div>

//               {/* Updated Gender Section */}
//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Gender<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <div className="flex gap-4 mt-[25px]">
//                   {["Male", "Female", "Other"].map((gender) => (
//                     <label
//                       key={gender}
//                       className={`flex items-center gap-2 text-[14px] ${
//                         formData.gender === gender
//                           ? "text-black"
//                           : "text-[#A0A8AC]"
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name="gender"
//                         value={gender}
//                         checked={formData.gender === gender}
//                         onChange={handleChange}
//                         className={`${
//                           errors.gender ? "border-red-500" : "border-gray-300"
//                         }`}
//                       />
//                       {gender}
//                     </label>
//                   ))}
//                   {errors.gender && (
//                     <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
//                   )}
//                 </div>
//               </div>

//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Position<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="position"
//                   value={formData.position}
//                   onChange={handleChange}
//                   placeholder="Your current position"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.position ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.position && (
//                   <p className="text-red-500 text-xs mt-1">{errors.position}</p>
//                 )}
//               </div>

//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Location<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   placeholder="Your current location"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] 
//               <div className="mt-[10px] md:mt-0">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Location<span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   placeholder="Your current location"
//                   className={`border p-2 md:p-4 w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] 
//                     ${
//                       errors.location === "red"
//                         ? "border-red-500"
//                         : errors.location === "orange"
//                         ? "border-orange-500"
//                         : "border-gray-300"
//                     }`}
//                 />
//               </div>
//                 />
//               </div>

//               <div className="mt-[10px] md:mt-0 col-span-2">
//                 <label className="text-[12px] md:text-[14px] font-normal text-[#333]">
//                   Upload Resume (PDF file less then 5MB)
//                   <span className="text-[#fe6b6b]">*</span>
//                 </label>
//                 <input
//                   type="file"
//                   name="resume"
//                   accept="application/pdf"
//                   onChange={handleFileChange}
//                   className={`border p-2 px-4 pt-[10px] w-full text-[14px] text-[#333] rounded mt-[6px] h-[48px] ${
//                     errors.resume ? "border-red-500" : "border-gray-300"
//                   }`}
//                 />
//                 {errors.resume && (
//                   <p className="text-red-500 text-xs mt-1">{errors.resume}</p>
//                 )}
//               </div>

//               <div className="md:col-span-2 col-span-1 flex justify-start mt-[20px]">
//                 <button
//                   type="submit"
//                   className="bg-[#FF8C00] p-[12px_24px] text-[20px] rounded-[12px] text-[#fff] shadow-md hover:transform hover:scale-105 transition-transform duration-300"
//                 >
//                   {loading ? "Submitting..." : "Submit"}
//                 </button>
//               </div>
//             </form>
//           )}
//         </div>
//       </div>
//     </Container>
//   );
// };

// export default ApplyForm;
