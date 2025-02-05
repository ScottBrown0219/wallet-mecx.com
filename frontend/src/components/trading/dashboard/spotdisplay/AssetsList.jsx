// AssetsList.jsx
import React, { useState } from "react";
import "./AssetsList.css";

const AssetsList = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [hideSmallBalances, setHideSmallBalances] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleHideSmallBalances = () => {
    setHideSmallBalances(!hideSmallBalances);
  };

  const assetsData = [
    {
      name: "USDT",
      fullName: "Tether",
      logo: "usdt-logo",
      total: "0",
      available: "0",
      frozen: "0",
      valuation: "0",
      actions: ["Earn", "Deposit", "Withdraw", "Convert", "Trade"],
    },
      {
        name: "BTC",
        fullName: "Bitcoin",
        logo: "btc-logo",
        total: "0",
        available: "0",
        frozen: "0",
        valuation: "0",
        actions: ["Earn", "Deposit", "Withdraw", "Convert", "Trade"],
      },
    {
      name: "ETH",
      fullName: "Ethereum",
      logo: "eth-logo",
      total: "0",
      available: "0",
      frozen: "0",
      valuation: "0",
      actions: ["Earn", "Deposit", "Withdraw", "Convert", "Trade"],
    },
    {
        name: "SOL",
        fullName: "Solana",
        logo: "sol-logo",
        total: "0",
        available: "0",
        frozen: "0",
        valuation: "0",
        actions: ["Deposit", "Withdraw", "Convert", "Trade"],
    },
      {
          name: "MX",
          fullName: "MX Token",
          logo: "mx-logo",
          total: "0",
          available: "0",
          frozen: "0",
          valuation: "0",
          actions: ["Deposit", "Withdraw", "Convert", "Trade"],
      },
  ];

    const filteredAssets = assetsData.filter((asset) => {
        const nameMatch =
            asset && asset.name
                ? asset.name.toLowerCase().includes(searchText.toLowerCase()) ||
                asset.fullName.toLowerCase().includes(searchText.toLowerCase())
                : false;
        const balanceMatch = hideSmallBalances ? (parseFloat(asset.total) > 0) : true;
        return nameMatch && balanceMatch;
    });

  return (
    <div className="assets-list-container">
      <div className="assets-list-header">
        <div className="assets-list-title">
          <h2>Assets List</h2>
          <div className="search-and-filter">
            <input
              type="text"
              placeholder="Search"
              className="search-input"
              value={searchText}
              onChange={handleSearchChange}
            />
            <div className="right-header-content">
            <span
              className={`small-balances ${hideSmallBalances ? "active" : ""}`}
              onClick={handleHideSmallBalances}
            >
              Hide Small Balances ⓘ
            </span>
            <span className={"simplified-list"}>
                Simplified List ⓘ
            </span>
              <span className={"convert-small-balances"}>
                Convert small balances to MX 
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="assets-list-tabs">
        <button
          className={activeTab === "All" ? "active" : ""}
          onClick={() => handleTabChange("All")}
        >
          All
        </button>
        <button
          className={activeTab === "Main" ? "active" : ""}
          onClick={() => handleTabChange("Main")}
        >
          Main
        </button>
        <button
          className={activeTab === "Innovation" ? "active" : ""}
          onClick={() => handleTabChange("Innovation")}
        >
          Innovation
        </button>
        <button
          className={activeTab === "Assessment" ? "active" : ""}
          onClick={() => handleTabChange("Assessment")}
        >
          Assessment
        </button>
        <button
          className={activeTab === "Delisted" ? "active" : ""}
          onClick={() => handleTabChange("Delisted")}
        >
          Delisted
        </button>
        <button
          className={activeTab === "Dividend" ? "active" : ""}
          onClick={() => handleTabChange("Dividend")}
        >
          Dividend
        </button>
      </div>

      <div className="assets-list-content ">
        <table>
          <thead>
            <tr>
              <th>Crypto</th>
                <th>Total</th>
                <th>Available Balance</th>
                <th>Frozen Balance</th>
                <th>USDT Valuation</th>
              <th>Action</th>
            </tr>
          </thead>
            <tbody>
            {filteredAssets.map((asset, index) => (
                  <tr key={index}>
                    <td>
                      <div className="asset-info">
                          <span className={`asset-logo ${asset.logo}`}></span>
                        <div className="asset-name-full">
                          <span>{asset.name}</span>
                          <span>{asset.fullName}</span>
                        </div>
                      </div>
                    </td>
                      <td>
                          <div>
                          <span>{asset.total}</span>
                          <span>≈ 0.00 USD</span>
                          </div>
                      </td>
                      <td>
                          <div>
                              <span>{asset.available}</span>
                              <span>≈ 0.00 USD</span>
                          </div>
                      </td>
                      <td>
                          <div>
                              <span>{asset.frozen}</span>
                              <span>≈ 0.00 USD</span>
                          </div>
                      </td>
                      <td>
                          {asset.valuation}
                      </td>
                    <td className="actions-cell">
                      {asset.actions.map((action, index) => (
                        <span key={index} className="action-link">{action}</span>
                      ))}
                    </td>
                  </tr>
              ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetsList;