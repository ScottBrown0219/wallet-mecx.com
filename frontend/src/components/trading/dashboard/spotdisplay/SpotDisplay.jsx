// SpotDisplay.jsx
import React from "react";
import EstimatedBalance from "./EstimatedBalance";
import SpotTradingFees from "./SpotTradingFees";
import "./SpotDisplay.css";
import "../overviewdisplay/overview.css";
import SpotAssetsList from "./SpotAssetsList";

const SpotDisplay = () => {
  return (
    <div className="overview-page">
      <EstimatedBalance />
      <SpotTradingFees />
      <div className="assets-container">
        <SpotAssetsList />
      </div>
    </div>
  );
};

export default SpotDisplay;
