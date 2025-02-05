import React, { memo, useState } from "react";
import { useTrading } from "../../contexts/TradingContext";
import MarketAssetSelector from "../common/AssetSelector/MarketAsset";
import TradingViewWidget from "../common/Chart/TradingViewWidget";
import PriceTicker from "../common/PriceTicker/PriceTicker";
import "./styles.css";

const Market = () => {
    const {
        futuresAssetType,
        setFuturesAssetType,
        futuresCurrentPrices,
        spotAssetType,
        setSpotAssetType,
        spotCurrentPrices,
    } = useTrading();

    const [activeTab, setActiveTab] = useState("futures");

    const isFuture = activeTab === "futures";

    return (
        <div className="trading-panel" id="marketPage" style={{ width: "100vw", overflow: "hidden" }}>
            <div className="price-ticker-market">
                {futuresCurrentPrices.map((price) => (
                    <PriceTicker key={price.assetType} price={price} />
                ))}
            </div>

            <div className="asset-selector-container">
                <MarketAssetSelector
                    type={activeTab}
                    selectedAsset={isFuture ? futuresAssetType : spotAssetType}
                    onAssetSelect={isFuture ? setFuturesAssetType : setSpotAssetType}
                    currentPrices={isFuture ? futuresCurrentPrices : spotCurrentPrices}
                    dropdownId={`${activeTab}-dropdownSelected`}
                    optionsId={`${activeTab}-dropdownOptions`}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab} 
                />
            </div>

            <div className="market-chart">
                <TradingViewWidget
                    symbol={`${(isFuture ? futuresAssetType : spotAssetType) || "BTC"}USDT`}
                    id={`chart_${activeTab.toLowerCase()}`}
                />
            </div>
        </div>
    );
};

export default memo(Market);
