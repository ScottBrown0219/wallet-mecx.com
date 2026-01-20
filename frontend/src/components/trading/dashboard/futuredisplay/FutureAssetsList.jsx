import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TablePagination,
  Paper,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import "./FutureAssetsList.css";
import "../spotdisplay/SpotAssetsList.css";

const FutureAssetsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hideSmallBalances, setHideSmallBalances] = useState(false);
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const assets = useMemo(
    () => [
      {
        crypto: "USDT",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "BTC",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "ETH",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "BSV",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "BCH",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "CRV",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "ATOM",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "SOL",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "AVAX",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "CHZ",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "ETC",
        totalEquity: 18,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "XRP",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "XLM",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
      {
        crypto: "LINK",
        totalEquity: 0,
        bonus: 0,
        walletBalance: 0,
        unrealizedPnl: 0,
        positionMargin: 0,
        orderMargin: 0,
        availableMargin: 0,
      },
    ],
    []
  );

  const sortedAndFilteredAssets = useMemo(() => {
    let filteredAssets = assets.filter((asset) => {
      const cryptoMatch = asset.crypto
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const balanceMatch =
        !hideSmallBalances || Math.abs(asset.totalEquity) > 0;
      return cryptoMatch && balanceMatch;
    });

    filteredAssets.sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortOrder === "asc" ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return filteredAssets;
  }, [assets, searchTerm, hideSmallBalances, sortKey, sortOrder]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  return (
    <>
      <div className="assets-list-container">
        <div className="asset-header">
          <div>
            <h2>Assets List</h2>
          </div>

          <div className="d-flex">
            <div className="asset-header-1">
              <TextField
                label="Search"
                variant="outlined"
                size="small"
                value={searchTerm}
                style={{backgroundColor:"rgba(170, 177, 190, 0.12)", borderRadius:"10px", width:"200px", height:"39px"}}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="asset-header-2">
              <FormControlLabel
                control={
                  <Checkbox
                    style={{borderColor:"#1c1d21"}}
                    checked={hideSmallBalances}
                    onChange={(e) => setHideSmallBalances(e.target.checked)}
                  />
                }
                label="Hide Small Balances"
              />
              <svg
                class="sc-eqUAAy cMqsAc mx-icon handle_iconTool__ou1Uu"
                focusable="false"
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
            </div>
          </div>
        </div>

        <TableContainer>
          <Table responsive striped bordered hover className="table-fixed">
            <TableHead>
              <TableRow>
                <TableCell style={{ color: "#87909F", textAlign:"left"}}>
                  <TableSortLabel
                    style={{marginLeft:"15px"}}
                    active={sortKey === "crypto"}
                    direction={sortOrder}
                    onClick={() => handleSort("crypto")}
                  >
                    crypto
                  </TableSortLabel>
                </TableCell>
                {[
                  "totalEquity",
                  "bonus",
                  "walletBalance",
                  "unrealizedPnl",
                  "positionMargin",
                  "orderMargin",
                  "availableMargin",
                ].map((col) => (
                  <TableCell
                    key={col}
                    style={{ color: "#87909F"}}
                  >
                    <TableSortLabel
                      active={sortKey === col}
                      direction={sortOrder}
                      onClick={() => handleSort(col)}
                    >
                      {col.charAt(0).toUpperCase() + col.slice(1)}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedAndFilteredAssets
                .slice(
                  currentPage * rowsPerPage,
                  (currentPage + 1) * rowsPerPage
                )
                .map((asset, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <img
                          src={`/icon/${asset.crypto.toLowerCase()}.png`}
                          style={{ width: "48px", height: "48px" }}
                          alt={asset}
                          // ref={selectedAssetRef}
                          onError={(e) => {
                            e.target.src = "/icon/default.png";
                          }}
                        />
                        <span>{asset.crypto}</span>
                      </div>
                    </TableCell>
                    <TableCell>{asset.totalEquity}</TableCell>
                    <TableCell>{asset.bonus}</TableCell>
                    <TableCell>{asset.walletBalance}</TableCell>
                    <TableCell>{asset.unrealizedPnl}</TableCell>
                    <TableCell>{asset.positionMargin}</TableCell>
                    <TableCell>{asset.orderMargin}</TableCell>
                    <TableCell>{asset.availableMargin}</TableCell>
                    <TableCell className="action-col">
                      <button className="btn btn-sm btn-primary">
                        Transfer
                      </button>{" "}
                      <button className="btn btn-sm btn-secondary">
                        Trade
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          style={{color:"#87909F"}}
          count={sortedAndFilteredAssets.length}
          rowsPerPage={rowsPerPage}
          page={currentPage}
          onPageChange={(event, newPage) => setCurrentPage(newPage)}
        />
      </div>
    </>
  );
};

export default FutureAssetsList;
