import { Box, Modal } from "@mui/material";
import React, { memo, useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  outline: 0,
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
};

const CurrencyOptionModal = memo(
  ({
   
    currencies = [],
    selectCurrencyHandler = () => {},
    open = false,
    onClose = () => {},
  }) => {
 

    const [searchCurrencyCode, setSearchCurrencyCode] = useState("");
    const [filteredCurrenciesCode, setFilteredCurrenciesCode] = useState([]);

    useEffect(() => {
      const filtered = currencies.filter(
        (item) =>
          item.value.toUpperCase().includes(searchCurrencyCode.toUpperCase()) ||
          item.label.toUpperCase().includes(searchCurrencyCode.toUpperCase())
      );
      setFilteredCurrenciesCode(filtered);
    }, [searchCurrencyCode, currencies]);

    return (
      <Modal open={open} onClose={onClose}>
        <Box
          //  sx={style}
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 outline-0 rounded-[16px] box-shadow transition-all w-full xl:w-[800px] px-6
           }`}
        >
          <div className="flex flex-col w-full rounded-[16px] py-6 px-6 bg-white">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Select Currency
              </h2>
              <button
                className="text-gray-500 hover:text-gray-700 transition-colors"
                onClick={onClose}
              >
                <RxCross2 className="text-2xl" />
              </button>
            </div>

            {/* Search Input */}
            <div className="mb-6">
              <input
                className="w-full p-3 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                type="text"
                placeholder="Search by code or country..."
                value={searchCurrencyCode}
                onChange={(e) => setSearchCurrencyCode(e.target.value)}
              />
            </div>

            {/* Currency List */}
            <div className="h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="grid grid-cols-3 gap-3">
                {filteredCurrenciesCode.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                    onClick={() => {
                      selectCurrencyHandler(item);
                      setSearchCurrencyCode("");
                      onClose();
                    }}
                  >
                    <div className="flex gap-4 ">
                      <span className="text-lg  text-[#7b7b7b] font-medium">
                        {item.value}
                      </span>
                      <span className="text-base  text-gray-400 font-medium">
                        {item.symbol}
                      </span>
                      {/* <span className="text-xs text-gray-500 truncate max-w-[150px]">
                        {item.label}
                      </span> */}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* No Results Message */}
            {filteredCurrenciesCode.length === 0 && (
              <div className="text-center py-10 text-gray-500">
                No currencies found matching your search.
              </div>
            )}
          </div>
        </Box>
      </Modal>
    );
  }
);

CurrencyOptionModal.displayName = "CurrencyOptionModal";

export default CurrencyOptionModal;
