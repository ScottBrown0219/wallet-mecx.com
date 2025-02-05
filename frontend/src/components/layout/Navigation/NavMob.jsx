import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { GoHome } from "react-icons/go";
import { FaChartLine } from "react-icons/fa";
import { LuArrowUpDown } from "react-icons/lu";
import { TbFileInvoice } from "react-icons/tb";
import { IoWalletOutline } from "react-icons/io5";

const MobileNavigation = () => {
  return (
    <nav className="mobileNav">
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "mobile-item active" : "mobile-item")}
      >
        <GoHome size={20} style={{ cursor: 'pointer' }} />
        <p>Home</p>
      </NavLink>

      <NavLink
        to="/markets"
        className={({ isActive }) => (isActive ? "mobile-item active" : "mobile-item")}
      >
        <FaChartLine size={20} style={{ cursor: 'pointer' }} />
        <p>Markets</p>
      </NavLink>

      <NavLink
        to="/spot"
        className={({ isActive }) => (isActive ? "mobile-item active" : "mobile-item")}
      >
        <LuArrowUpDown size={20} style={{ cursor: 'pointer' }} />
        <p>Trading</p>
      </NavLink>

      <NavLink
        to="/futures"
        className={({ isActive }) => (isActive ? "mobile-item active" : "mobile-item")}
      >
        <TbFileInvoice size={20} style={{ cursor: 'pointer' }} />
        <p>Futures</p>
      </NavLink>

      <NavLink
        to="/wallet"
        className={({ isActive }) => (isActive ? "mobile-item active" : "mobile-item")}
      >
        <IoWalletOutline size={20} style={{ cursor: 'pointer' }} />
        <p>Wallets</p>
      </NavLink>
    </nav>
  );
};

export default memo(MobileNavigation);
