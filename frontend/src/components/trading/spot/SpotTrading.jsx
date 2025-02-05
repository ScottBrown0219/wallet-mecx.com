import React, { memo, useMemo } from "react";
import { useTrading } from "../../../contexts/TradingContext";
import AssetSelector from "../../common/AssetSelector/AssetSelecter";
import TradingViewWidget from "../../common/Chart/TradingViewWidget";
import SpotOrderForm from "./SpotOrderForm";
import SpotPositions from "./SpotPositions";
import SpotStatistics from "./SpotStatistics";
import PriceTicker from "../../common/PriceTicker/PriceTicker";
import "./styles.css";
import { useAuth } from "../../../contexts/AuthContext";
import WalletPanel from "../../common/WalletPanel";

const SpotTrading = () => {
  const { spotAssetType, setSpotAssetType, spotCurrentPrices, balances } =
    useTrading();
  const { isAuthenticated } = useAuth();

  // const pricesArray = useMemo(() => {
  //   if (spotCurrentPrices && typeof spotCurrentPrices === "object" && !Array.isArray(spotCurrentPrices)) {
  //     return Object.values(spotCurrentPrices);
  //   }
  //   return Array.isArray(spotCurrentPrices) ? spotCurrentPrices : [];
  // }, [spotCurrentPrices]);

  return (

    <div id="spot" className="trading-panel">
      <div id="spot-now-price" className="price-ticker">
      {spotCurrentPrices.map((price) => (
          <PriceTicker key={price.assetType} price={price} />
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "5px" }}>
        <div className="order-header" style={{ flexBasis: "25%",}}>
          <AssetSelector
            type="spot"
            selectedAsset={spotAssetType}
            onAssetSelect={setSpotAssetType}
            currentPrices={spotCurrentPrices}
            dropdownId="spot-dropdownSelected"
            optionsId="spot-dropdownOptions"
          />
          <div id="spot-assets-statistics" className="asset-statistics" />
        </div>
        <div style={{ width: "78%", margin: "5px 0", backgroundColor: "#16171a", borderRadius: "4px", }}></div>
      </div>

      <div className="trading-container" style={{ display: "flex", gap: "5px" }}>
        <div className="chart-container">
          <TradingViewWidget
            symbol={`${spotAssetType}USDT`}
            id={`chart_${spotAssetType.toLowerCase()}`}
          />
        </div>
        <div className="order-panel">
          <SpotOrderForm
            assetType={spotAssetType}
            balances={balances}
            currentPrice={ spotCurrentPrices.find((p) => p.assetType === spotAssetType) ?.price }
          />
        </div>
      </div>
      <div style={{ display: "flex" }} className="app-container">
        <div className="flex-1" style={{ width: "calc(100% - 400px)" }}>
          <SpotPositions />
        </div>
        <div className="wallet" style={{ width: 400, flex: 0 }}>
          {isAuthenticated && <WalletPanel />}
        </div>
      </div>
    </div>
  );
};

export default memo(SpotTrading);