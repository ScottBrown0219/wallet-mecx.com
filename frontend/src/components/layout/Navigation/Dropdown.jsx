import React, { memo, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa";

const DropdownItem = ({ title, description, imageSrc, altText, to }) => (

  <NavLink className="dropdown-item" to={to} >
    <img src={imageSrc} alt={altText} style={{ width: "40px", height: "40px", cursor: "pointer", transition: "all 0.3s", }} />
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", fontWeight: "600", }} >
      <h1 style={{ fontSize: "15px" }}>{title}</h1>
      <p style={{ fontSize: "8px", color: "#6f7582" }}>{description}</p>
    </div>
  </NavLink>
);

const DropdownTab = ({ label, items, to }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const handleMouseEnter = () => { const timeout = setTimeout(() => { setShowDropdown(true); }); setDropdownTimeout(timeout); };
  const handleMouseLeave = () => { clearTimeout(dropdownTimeout); setShowDropdown(false); };

  return (
    <div className="tab-item" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} >
      <NavLink to={to} style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "4px", cursor: "pointer", }} >
        {label} <FaAngleDown style={{ transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease", }} />
      </NavLink>
      {showDropdown && (
        <div className="dropdown">
          {items.map((item, index) => (
            <DropdownItem key={index} title={item.title} description={item.description} imageSrc={item.imageSrc} altText={item.altText} to={item.to} />
          ))}
        </div>
      )}
    </div>
  );
};

export default memo(DropdownTab);
