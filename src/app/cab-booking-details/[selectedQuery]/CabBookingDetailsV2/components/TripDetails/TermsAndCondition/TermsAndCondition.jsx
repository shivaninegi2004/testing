import { Checkbox, FormControlLabel } from "@mui/material";
import Link from "next/link";
import React from "react";

const TermsAndCondition = () => {
  return (
    <>
      <div id="tncChecks" className="mb-2 mt-4">
        <div className="flex items-center">
          <FormControlLabel control={<Checkbox defaultChecked />} />
          <div className="text-[#717171] text-[14px] font-normal">
            By proceeding to book, I Agree to WTi Cabs{" "}
            <Link href="/privacy-policy" onClick={() => dispatch(closeModal())}>
              Privacy Policy
            </Link>
            , User Agreement and{" "}
            <Link href="/terms-of-use" onClick={() => dispatch(closeModal())}>
              Terms of Service
            </Link>
          </div>
        </div>
        <div className="flex items-center">
          <FormControlLabel control={<Checkbox defaultChecked />} />
          <div className="text-[#717171] text-[14px] font-normal">
            Use Pickup Location as billing address
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndCondition;
