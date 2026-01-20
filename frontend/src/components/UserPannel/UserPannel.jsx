import React, { useEffect, useState } from "react";
import './user.css';
import UserNav from "./UserNav";
import { useAuth } from "../../contexts/AuthContext";
import Sidebar from "../trading/dashboard/sidebar/Sidebar";
import Overview from "../trading/dashboard/overviewdisplay/Overview";
import FuturesDisplay from "../trading/dashboard/futuredisplay/FuturesDisplay";
import SpotDisplay from "../trading/dashboard/spotdisplay/SpotDisplay";
import Wallet from "../Wallet/Wallet";
import BalanceDashboard from "../trading/dashboard/BalanceDashboard";
import MobileDashboard from "../trading/dashboard/MobileDashboard";



const UserPannel = () => {
  const { isAuthenticated } = useAuth();

  const [selectedContent, setSelectedContent] = useState('total');

  const handleSidebarSelect = (itemId) => {
    setSelectedContent(itemId);
  };
  let content;
  switch (selectedContent) {
    case 'overview':
      content = <Overview />;
      break;
    case 'futures':
      content = <FuturesDisplay />;
      break;
    case 'spot':
      content = <SpotDisplay />;
      break;
    default:
      content = <Overview />;
  }

  return (
    <main className="user-pannel">
      <div className="user-pannel-browser">
        <h1
          className="mt-2"
          style={{
            fontWeight: '600',
            fontSize: '25px',
          }}
        >
          Welcome To Trading App
        </h1>

        {isAuthenticated ? (

          <div className="main-content">
            <Sidebar onSelect={handleSidebarSelect} />

            <div className="content-area">
              {content}
            </div>
          </div>

        ) : (
          <UserNav />
        )}
      </div>
      <div className="user-pannel-mobile">
        {isAuthenticated ? (
          <MobileDashboard />
          // <BalanceDashboard />
        ) : (
          <UserNav />
        )}
      </div>


    </main>
  );
};

export default UserPannel;
