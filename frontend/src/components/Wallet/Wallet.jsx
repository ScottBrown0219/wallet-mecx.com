import React, { useState, memo, useRef, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";
import Register from "../auth/Register";
import BalanceDashboard from "../trading/dashboard/sidebar/Sidebar";

const Wallet = () => {
  const { isAuthenticated } = useAuth();
 
  return (
    <div>
        {isAuthenticated ? (
            <BalanceDashboard />
        ): (
            <Register />
        )}
     
    </div>
    
  );
};

export default memo(Wallet);