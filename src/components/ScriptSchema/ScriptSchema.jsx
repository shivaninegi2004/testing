import React from "react";
import Script from "next/script";
const ScriptSchema = ({ schemaData }) => {
  // console.log(schemaData);
  return (
    <Script
      id="schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};

export default ScriptSchema;
