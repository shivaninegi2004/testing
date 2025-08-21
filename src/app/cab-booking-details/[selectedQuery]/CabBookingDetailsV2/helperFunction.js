export const getExtraInclusionAndExclusionsCharges = ({ extraCharges }) => {
  const includedCharges = [];
  const excludedCharges = [];

  const isObjectEmpty = extraCharges && Object.keys(extraCharges).length === 0;
  if (
    extraCharges === undefined ||
    isObjectEmpty === null ||
    isObjectEmpty === true
  ) {
    return [];
  }

  const extraChargesKeysArr = extraCharges && Object.keys(extraCharges);

  extraChargesKeysArr.forEach((key) => {
    let singleCharge = extraCharges[key];
    if (singleCharge.is_included_in_grand_total === true) {
      includedCharges.push({ type: key, ...singleCharge });
    }
    else{
        excludedCharges.push({ type: key, ...singleCharge });

    }
  });

  return {
    includedCharges : includedCharges || [],
    excludedCharges : excludedCharges  || []
  };
};


