import React from "react";
import FuturesTradingFees from "./FuturesTradingFees.jsx";
import FuturesBalance from "./FuturesBalance.jsx";
import "../overviewdisplay/overview.css";
import AssetsList from "./AssetsTable.jsx";
import FutureAssetsList from "./FutureAssetsList.jsx";

function FuturesDisplay() {
  return (
    <div className="overview-page">
      <FuturesBalance />
      <FuturesTradingFees />
      <div className="assets-container">
        <FutureAssetsList  />
      </div>
    </div>
  );
}

export default FuturesDisplay;
