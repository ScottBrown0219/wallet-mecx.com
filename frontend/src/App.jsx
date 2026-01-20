"use client";

import React from "react";
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { TradingProvider } from "./contexts/TradingContext";
// import Login from "./components/auth/Login";
import Login from "./components/auth/Login_mexc";
// import Register from "./components/auth/Register";
import Register from "./components/auth/Register_mexc";
import SucessRegister from "./components/auth/SuccessRegister";
import Verify from "./components/auth/Verify";
import TradingApp from "./components/trading/TradingApp";
import FuturesTrading from "./components/trading/futures/FuturesTrading";
import SpotTrading from "./components/trading/spot/SpotTrading";
import HomePage from "./components/layout/HomePage";
import {Provider} from "./components/ui/provider";
import {Provider as ChakraProvider} from "./components/ui/provider";
import { Toaster } from "./components/ui/toaster";
import Market from "./components/markets/Market";
import NavMob from "./components/layout/Navigation/NavMob";
import './App.css' 
import UserPannel from "./components/UserPannel/UserPannel";
import Wallet from "./components/Wallet/Wallet";

// Let's update the ProtectedRoute to be more explicit

const App = () => {
  return (
    <Router>
      <AuthProvider>
        {/* Guest Routes */}
        <TradingProvider>
          <ChakraProvider>
            <Toaster />
            <div className="container">
              <div className="comp">
                <TradingApp />
              </div>
              <div className="routes">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="register" element={<Register />} />
                  <Route path="successregister" element={<SucessRegister />} />
                <Route path="verify" element={<Verify />} />
                <Route path="futures" element={<FuturesTrading />} />
                  <Route path="spot" element={<SpotTrading />} />
                  <Route path="markets" element={<Market />} />
                  <Route path="login" element={<Login />} />
                  <Route path="wallet" element={<Wallet/>} />
                  <Route path="dashboard" element={<UserPannel />} />
                </Routes>
              </div>
              <div className="mobile">
                <NavMob />
              </div>
            </div>
          </ChakraProvider>
        </TradingProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;