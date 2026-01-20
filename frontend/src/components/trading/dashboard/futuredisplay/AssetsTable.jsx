// AssetsTable.jsx
import React, { useState } from "react";
import "./AssetsTable.css";
import { assetsData } from "./assetsData";

const AssetsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hideSmallBalances, setHideSmallBalances] = useState(false);
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Adjust as needed

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // Reset pagination on search
  };

  const handleHideSmallBalances = (event) => {
    setHideSmallBalances(event.target.checked);
    setCurrentPage(1); // Reset pagination on toggle
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const filteredAssets = assetsData.filter(
    (asset) =>
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!hideSmallBalances || asset.totalEquity > 0)
  );

  const sortedAssets = [...filteredAssets].sort((a, b) => {
    if (sortBy) {
      const valueA = a[sortBy];
      const valueB = b[sortBy];

      if (typeof valueA === "number" && typeof valueB === "number") {
        return sortOrder === "asc" ? valueA - valueB : valueB - valueA;
      } else {
        const stringA = String(valueA).toLowerCase();
        const stringB = String(valueB).toLowerCase();
        return sortOrder === "asc"
          ? stringA.localeCompare(stringB)
          : stringB.localeCompare(stringA);
      }
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedAssets.length / itemsPerPage);
  const paginatedAssets = sortedAssets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const headers = [
    { key: "name", label: "Crypto" },
    { key: "totalEquity", label: "Total Equity" },
    { key: "bonus", label: "Bonus" },
    { key: "walletBalance", label: "Wallet Balance" },
    { key: "unrealizedPNL", label: "Unrealized PNL" },
    { key: "positionMargin", label: "Position Margin" },
    { key: "orderMargin", label: "Order Margin" },
    { key: "availableMargin", label: "Available Margin" },
    { key: "action", label: "Action" },
  ];

  return (
    <div className="assets-table-container">
      <table>
        <thead>
          {/* <tr> */}
            <div className="assets-table-header">
              <div className="assets-table-title">
                Assets List
                <div className="search-and-filter">
                  <input
                    type="text"
                    placeholder="Search"
                    className="search-input"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                  <label className="hide-small-balances-label">
                    <input
                      type="checkbox"
                      checked={hideSmallBalances}
                      onChange={handleHideSmallBalances}
                    />
                    Hide Small Balances ⓘ
                  </label>
                </div>
              </div>
              <tr>
              <div className="assets-table-headers">
                {headers.map((header) => (
                  <th>
                    <span
                      key={header.key}
                      className="header-item"
                      onClick={() => handleSort(header.key)}
                    >
                      {header.label} {header.key !== "action" && "⬍"}
                      {sortBy === header.key &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                    </span>
                  </th>
                ))}
              </div>
              </tr>
            </div>
          {/* </tr> */}
        </thead>
        <tbody>
          <div className="assets-table-content">
            {paginatedAssets.map((asset) => (
              <tr>
                <div key={asset.id} className="asset-item">
                  <td>
                    <div className="asset-name">
                      <span className="asset-icon">{asset.icon}</span>
                      <span>{asset.name}</span>
                    </div>
                  </td>
                  <div className="asset-values">
                    <td>
                      <span>
                        {asset.totalEquity} <br /> ≈0.00 USD
                      </span>
                    </td>
                    <td>
                      <span>{asset.bonus}</span>
                    </td>
                    <td>
                      <span>{asset.walletBalance}</span>
                    </td>
                    <td>
                      <span>{asset.unrealizedPNL}</span>
                    </td>
                    <td>
                      <span>{asset.positionMargin}</span>
                    </td>
                    <td>
                      <span>{asset.orderMargin}</span>
                    </td>
                    <td>
                      <span>{asset.availableMargin}</span>
                    </td>
                    <td>
                      <span className="action-buttons">
                        <span className="transfer">Transfer</span>
                        <span className="trade">Trade</span>
                      </span>
                    </td>
                  </div>
                </div>
              </tr>
            ))}
          </div>
          <div className="pagination">
            <button onClick={goToPreviousPage} disabled={currentPage === 1}>
              {"<"}
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
            >
              {">"}
            </button>
          </div>
        </tbody>
      </table>
    </div>
  );
};

export default AssetsTable;
