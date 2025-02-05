import React, { memo, useState } from "react";
import DropdownTab from "./Dropdown";
import { NavLink } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa";

const Navigation = () => {

  const futuresItems = [
    {
      title: "USDT-M Futures",
      description: "Perpetual futures settled in USDT",
      imageSrc: "/nav/future/futures.png",
      to: '/futures'
    },
    {
      title: "USDT-M Futures",
      description: "Perpetual futures settled in USDT",
      imageSrc: "/nav/future/futures.png",
      to: '/futures'
    },
  ];

  const spotItems = [
    {
      title: "Spot",
      description: "High quality assets, low fees",
      imageSrc: "/nav/future/spot.png",
      to: '/spot'
    },
    {
      title: "Spot",
      description: "High quality assets, low fees",
      imageSrc: "/nav/future/spot.png",
      to: '/spot'
    },
  ];

  return (
    <nav className="tab" style={{ height:'60px' }}>
      <NavLink to="/" className="home">
        <img src="/mexc.svg" style={{ width: "160px", height: "60px", cursor: "pointer", transition: "all 0.3s", }} />
      </NavLink>
      <NavLink to="/markets" className="tab-item">
        Markets
      </NavLink>

      <DropdownTab label="Futures" items={futuresItems} to="/futures" />
      <DropdownTab label="Spot" items={spotItems}   to="/spot" />
    </nav>
  );
};

export default memo(Navigation);
