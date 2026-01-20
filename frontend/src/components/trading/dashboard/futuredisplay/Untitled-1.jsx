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

const FutureAssetsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hideSmallBalances, setHideSmallBalances] = useState(false);
  const [sortKey, setSortKey] = useState("crypto");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(0);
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
    setSortKey(key);
    setSortOrder(sortKey === key && sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <Paper className="table-container">
      <div className="table-header">
        <h3>Assets List</h3>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={hideSmallBalances}
              onChange={(e) => setHideSmallBalances(e.target.checked)}
            />
          }
          label="Hide Small Balances"
        />
      </div>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {[
                "crypto",
                "totalEquity",
                "bonus",
                "walletBalance",
                "unrealizedPnl",
                "positionMargin",
                "orderMargin",
                "availableMargin",
              ].map((col) => (
                <TableCell key={col}>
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
              .slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage)
              .map((asset, index) => (
                <TableRow key={index}>
                  {Object.keys(asset).map((key) => (
                    <TableCell key={key}>{asset[key]}</TableCell>
                  ))}
                  <TableCell>
                    <button className="btn-action">Transfer</button>
                    <button className="btn-action">Trade</button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={sortedAndFilteredAssets.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={(event, newPage) => setCurrentPage(newPage)}
      />
    </Paper>
  );
};

export default FutureAssetsList;
