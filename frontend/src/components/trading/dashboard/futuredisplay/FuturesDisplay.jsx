import React from "react";
import FuturesFees from "./FuturesFees";
import FuturesBalance from "./FuturesBalance.jsx";
import "./futures.css";
import AssetsList from "./AssetsTable.jsx";

function FuturesDisplay() {
  return (
    <div className="futures-page">
      <FuturesBalance />
      <div className="main-futures"></div>
      <FuturesFees />
      <div className="main-futures"></div>
      <AssetsList />
    </div>
  );
}

export default FuturesDisplay;
