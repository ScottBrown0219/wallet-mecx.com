import React from "react";
import "./AssetAllocation.css";
import { mockAssetAllocation } from "./mockData";
import CircleChartCanvas from "./CircleCanvas";

function AssetAllocation() {
  return (
    <div className="asset-allocation-container">
      <div className="asset-allocation-header">
        <h2>Asset Allocation</h2>
        <a href="#">Proof of Reserves (PoR) </a>
      </div>

      <div className="asset-allocation-content">
        <div className="asset-allocation-chart">
          <div className="chart">
            {/* <h2>Asset Allocation</h2> */}
            <CircleChartCanvas
              text="Asset Allocation"
              textColor="white"
              textSize={18}
              percent={100}
              radius={80}
              color={"#1a3466"}
              strokeWidth={10}
              centerX={100}
              centerY={100}
            />
          </div>
        </div>
        <div className="asset-allocation-items">
          {mockAssetAllocation.map((item) => (
            <div className="asset-allocation-item" key={item.name}>
              <span
                style={{ backgroundColor: item.color }}
                className="dot"
              ></span>
              <span>{item.name}</span>
              <span className="allocation-value">
                {item.usdt} ≈ {item.usd} USD
              </span>
              <span className="allocation-percentage">{item.percentage}</span>
              <button>...</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AssetAllocation;
