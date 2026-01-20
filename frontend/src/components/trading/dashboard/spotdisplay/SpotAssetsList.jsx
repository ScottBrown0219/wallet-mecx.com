// SpotAssetsList.jsx
import React, { useState } from "react";
import "./SpotAssetsList.css";

const SpotAssetsList = () => {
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
    const balanceMatch = hideSmallBalances ? parseFloat(asset.total) > 0 : true;
    return nameMatch && balanceMatch;
  });

  return (
    <div className="assets-list-container">
      <div className="assets-list-header">
        {/* <div className="assets-list-title"> */}
          <div className="">
            <h3>Assets List</h3>
          </div>
          <div className="search-and-filter">
            <input
              type="text"
              placeholder="Search"
              className="search-input"
              style={{backgroundColor:"rgba(170, 177, 190, 0.12)", borderRadius:"10px", width:"200px", height:"39px"}}
              value={searchText}
              onChange={handleSearchChange}
            />
            <div className="right-header-content">
              <input
                type="checkbox"
                style={{ marginRight: "2px" }}
                checked={hideSmallBalances}
                onChange={(e) => setHideSmallBalances(e.target.checked)}
              />
              <span
                className={`small-balances ${
                  hideSmallBalances ? "active" : ""
                }`}
                onClick={handleHideSmallBalances}
              >
                Hide Small Balances
              </span>
              <svg
                class="sc-eqUAAy cMqsAc mx-icon handle_iconTool__ou1Uu"
                focusable="false"
                width="1em"
                height="1em"
                style={{ margin: "0 15px 0 5px" }}
                fill="currentColor"
                aria-hidden="true"
                viewBox="0 0 16 16"
                data-icon="InfoCircleOutlined"
              >
                <path d="M7.99999 4.42758C8.47676 4.42758 8.86327 4.79319 8.86327 5.24419C8.86327 5.69518 8.47676 6.06079 7.99999 6.06079C7.52322 6.06079 7.13672 5.69518 7.13672 5.24419C7.13672 4.79319 7.52322 4.42758 7.99999 4.42758Z"></path>
                <path d="M8.00096 12.093C7.58675 12.093 7.25096 11.7572 7.25096 11.343V7.64106C7.25096 7.22685 7.58675 6.89106 8.00096 6.89106C8.41518 6.89106 8.75096 7.22685 8.75096 7.64106V11.343C8.75096 11.7572 8.41518 12.093 8.00096 12.093Z"></path>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8ZM13.5 8C13.5 4.96243 11.0376 2.5 8 2.5C4.96243 2.5 2.5 4.96243 2.5 8C2.5 11.0376 4.96243 13.5 8 13.5C11.0376 13.5 13.5 11.0376 13.5 8Z"
                ></path>
              </svg>
              <input type="checkbox" style={{ marginRight: "2px" }} />
              <span className={"simplified-list"}>Simplified List</span>
              <svg
                class="sc-eqUAAy cMqsAc mx-icon handle_iconTool__ou1Uu"
                focusable="false"
                style={{ margin: "0 15px 0 5px" }}
                width="1em"
                height="1em"
                fill="currentColor"
                aria-hidden="true"
                viewBox="0 0 16 16"
                data-icon="InfoCircleOutlined"
              >
                <path d="M7.99999 4.42758C8.47676 4.42758 8.86327 4.79319 8.86327 5.24419C8.86327 5.69518 8.47676 6.06079 7.99999 6.06079C7.52322 6.06079 7.13672 5.69518 7.13672 5.24419C7.13672 4.79319 7.52322 4.42758 7.99999 4.42758Z"></path>
                <path d="M8.00096 12.093C7.58675 12.093 7.25096 11.7572 7.25096 11.343V7.64106C7.25096 7.22685 7.58675 6.89106 8.00096 6.89106C8.41518 6.89106 8.75096 7.22685 8.75096 7.64106V11.343C8.75096 11.7572 8.41518 12.093 8.00096 12.093Z"></path>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8ZM13.5 8C13.5 4.96243 11.0376 2.5 8 2.5C4.96243 2.5 2.5 4.96243 2.5 8C2.5 11.0376 4.96243 13.5 8 13.5C11.0376 13.5 13.5 11.0376 13.5 8Z"
                ></path>
              </svg>
              <span className={"convert-small-balances"}>
                Convert small balances to MX
              </span>
            </div>
          </div>
        {/* </div> */}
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
                <td>{asset.valuation}</td>
                <td className="actions-cell">
                  {asset.actions.map((action, index) => (
                    <span key={index} className="action-link">
                      {action}
                    </span>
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

export default SpotAssetsList;
