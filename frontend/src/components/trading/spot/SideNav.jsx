import React, { memo } from "react";
import { Button } from "@chakra-ui/react";
const SideNav = () => {
    const customColor = "#7d72f6"; 
  return (
    <main>
        <div style={{ display: "flex", flexDirection: 'column', gap: '10px', marginTop: '10%', }}>
          <button className="login-button" >
            <a href="/login" > Login </a>
          </button>
          <button className="register-button" >
            <a href="/register" > Sign Up </a>
          </button>
        </div>
    </main>
  );
};
export default SideNav;