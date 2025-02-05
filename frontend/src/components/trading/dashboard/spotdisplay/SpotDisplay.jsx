// SpotDisplay.jsx
import React from "react";
import EstimatedBalance from "./EstimatedBalance";
import SpotTradingFees from "./SpotTradingFees";
import "./SpotDisplay.css";
import AssetsList from "./AssetsList";

const SpotDisplay = () => {
  return (
    <div className="spot-container">
      <EstimatedBalance />
      <SpotTradingFees />
      <div className="assets-container">
        <AssetsList />
      </div>
    </div>
  );
};

export default SpotDisplay;
