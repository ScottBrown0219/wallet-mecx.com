import React from "react";
import EquityTrend from "./EquityTrend";
import RecentTransactions from "./RecentTransactions";
import NewUserExclusive from "./NewUserExclusive";
import BalanceDisplay from "./BalanceDisplay.jsx";
import AssetAllocation from "./AssetAllocation.jsx";
import "./overview.css";

function Overview() {
  return (
    <div className="overview-page">
      <BalanceDisplay />
      <div className="content-row">
        <EquityTrend />
        <RecentTransactions />
      </div>
      <NewUserExclusive />
      <div className="main-overview"></div>
      <AssetAllocation />
    </div>
  );
}

export default Overview;
