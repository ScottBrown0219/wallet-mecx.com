import React, { memo } from "react";
import Navigation from "../../layout/Navigation/Navigation";
import UserMenu from "../../layout/Header/UserMenu";
import WalletMenu from "../../layout/Header/WalletMenu";
import { useTrading } from "../../../contexts/TradingContext";
import "./styles.css";
import { useAuth } from "../../../contexts/AuthContext";
import { AccountBalanceWallet, SwapHoriz } from "@mui/icons-material";

const TradingNav = ({ onOpenTransfer, onOpenDeposit }) => {
  const { balances } = useTrading();
  const { isAuthenticated } = useAuth();
  return (
    <header className="main-header">
      <div className="nav-left">
        <Navigation />
      </div>
      {isAuthenticated ? (
        <div className="nav-right">
          <button
            className="action-button deposit-btn"
            onClick={onOpenTransfer}
          >
            <SwapHoriz />
            Transfer
          </button>

          <button className="action-button deposit-btn" onClick={onOpenDeposit}>
            <AccountBalanceWallet />
            Deposit
          </button>

          <WalletMenu balances={balances} />
          <UserMenu />
        </div>
      ) : (
        null
      )}
    </header>
  );
};

export default TradingNav;