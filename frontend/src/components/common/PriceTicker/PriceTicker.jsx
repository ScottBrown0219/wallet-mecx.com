import React, { memo } from "react";
import "./styles.css";

const PriceTicker = ({ price }) => {
  const formatPrice = (value) => new Intl.NumberFormat("en-US").format(value);
  const formatPercent = (value) => (value * 100).toFixed(2);

  const percentClass = price.percent >= 0 ? "percent-plus" : "percent-minus";

  return (
    <div className="price-ticker-item">
      <span className="asset-type">{price.assetType}:</span>
      <span className="price-value">{formatPrice(price.price)}</span>
      <span className={`price-percent ${percentClass}`}>
        {formatPercent(price.percent)}%
      </span>
    </div>
  );
};
 
export default memo(PriceTicker);




// import React, { useRef, useEffect, memo } from "react";
// import { motion } from "framer-motion";
// import "./styles.css";

// const PriceTicker = ({ prices = [] }) => {
//   const tickerRef = useRef(null);

//   const formatPrice = (value) =>
//     value !== undefined && value !== null
//       ? new Intl.NumberFormat("en-US").format(value)
//       : "N/A";

//   const formatPercent = (value) =>
//     value !== undefined && value !== null ? (value * 100).toFixed(2) : "N/A";

//   if (!Array.isArray(prices) || prices.length === 0) {
//     return <div>No prices available.</div>;
//   }

//   return (
//     <div className="price-ticker-container" style={{ overflow: "hidden" }}>
//       <motion.div
//         className="price-ticker"
//         style={{ display: "flex", whiteSpace: "nowrap" }}
//         animate={{ x: ["0%", "-100%"] }}
//         transition={{
//           ease: "linear",
//           duration: prices.length * 10, 
//           repeat: Infinity,
//         }}
//       >
//         {prices.map((price, index) => {
//           const percentClass =
//             price.percent >= 0 ? "percent-plus" : "percent-minus";
//           return (
//             <div
//               key={index}
//               className="price-ticker-item"
//               style={{
//                 display: "inline-block",
//                 margin: "0 15px",
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 gap: '5px'
//               }}
//             >
//               <span className="asset-type">{price.assetType}:</span>
//               <span className="price-value">{formatPrice(price.price)}</span>
//               <span className={`price-percent ${percentClass}`}>
//                 {formatPercent(price.percent)}%
//               </span>
//             </div>
//           );
//         })}
//       </motion.div>
//     </div>
//   );
// };

// export default memo(PriceTicker);