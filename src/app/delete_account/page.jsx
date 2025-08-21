"use client";
import React, { useState } from "react";
import { Modal, Box } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { useRouter } from "next/navigation";
const Page = ({ searchParams }) => {
  const [deletedText, setDeletedText] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
      router.push("/");
    }, 3000);
  };

  return (
    <>
      <div className="pt-16  flex items-center justify-center h-[90vh]">
        <div className="bg-white mx-auto p-16 my-5 max-md:p-5 w-[50%] max-md:w-[95%] rounded-lg flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-3">Deleting account...</h1>
            <p>
              Deleting your account will remove all of your information from our
              database. This cannot be undone.{" "}
            </p>
          </div>
          <div>
            <h2 className="text-[#777] my-2">
              To confirm this, type &quot;
              <span className="font-bold text-[#555]">DELETE</span>&quot;{" "}
            </h2>
            <div className="grid grid-cols-3 gap-5 max-md:gap-3">
              <input
                type="text"
                value={deletedText}
                onChange={(e) => setDeletedText(e.target.value)}
                className="border border-gray-400 rounded-lg px-4 py-3 max-md:px-2 max-md:py-1 col-span-2"
              />
              <button
                className={` ${
                  deletedText == "DELETE"
                    ? "bg-red-500 text-white"
                    : "bg-gray-200"
                } px-4 py-3 rounded-lg font-medium`}
                disabled={deletedText != "DELETE"}
                onClick={handleOpen}
              >
                Delete <span className="max-md:hidden">Account</span>
              </button>
            </div>
          </div>
        </div>
      </div>{" "}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="modal-title"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 2,
            borderRadius: 2,
          }}
        >
          <h2 className="text-center font-bold flex items-center justify-center gap-5">
            <span className="rounded-full p-1 h-12 w-12 bg-green-500 flex items-center justify-center">
              <CheckIcon className="text-white text-3xl" />
            </span>
            Deleted Successfully
          </h2>
        </Box>
      </Modal>
    </>
  );
};

export default Page;
