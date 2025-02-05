// AssetsTable.jsx
import React, { useState } from "react";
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
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Assets List</h3>
        <div className="d-flex align-items-center">
          <input
            type="text"
            placeholder="Search"
            className="form-control me-2"
            value={searchTerm}
            onChange={handleSearch}
          />
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="hideSmallBalances"
              checked={hideSmallBalances}
              onChange={handleHideSmallBalances}
            />
            <label className="form-check-label" htmlFor="hideSmallBalances">
              Hide Small Balances ⓘ
            </label>
          </div>
        </div>
      </div>
      <div className="table-responsive">
        <table className="table table-dark table-striped table-bordered">
          <thead>
            <tr>
              {headers.map((header) => (
                <th
                  key={header.key}
                  onClick={() => handleSort(header.key)}
                  style={{ cursor: "pointer" }}
                >
                  {header.label}
                  {sortBy === header.key && (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedAssets.map((asset) => (
              <tr key={asset.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <span className="me-2">{asset.icon}</span>
                    <span>{asset.name}</span>
                  </div>
                </td>
                <td>{asset.totalEquity} ≈0.00 USD</td>
                <td>{asset.bonus}</td>
                <td>{asset.walletBalance}</td>
                <td>{asset.unrealizedPNL}</td>
                <td>{asset.positionMargin}</td>
                <td>{asset.orderMargin}</td>
                <td>{asset.availableMargin}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-1">
                    Transfer
                  </button>
                  <button className="btn btn-sm btn-outline-success">
                    Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-primary"
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
        >
          {"<"}
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="btn btn-primary"
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
        >
          {">"}
        </button>
      </div>
    </div>
  );
};

export default AssetsTable;
