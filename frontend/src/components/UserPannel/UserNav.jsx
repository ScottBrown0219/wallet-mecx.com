import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import './user.css'

const UserNav = () => {
    return (
      <main>
        <div style={{ display: "flex", gap: '10px', marginTop: '10%', justifyContent: 'center', alignItems: 'center', width: '100vw' }}>
          <NavLink to='/login' 
            style={{ padding: "0.75rem", color: "white", border: "none", borderRadius: "999px", fontSize: "1rem", cursor: "pointer",  transition: "transform 0.2s ease", fontWeight: "600", 
            textDecoration: "none", width: '40vw', border: '1px solid white', textAlign: 'center' 
          }} 
          > Login
          </NavLink>
          <NavLink 
            to='/register'
            style={{ 
              padding: "0.75rem", backgroundImage: "linear-gradient(to right, rgb(142, 131, 251), rgb(93, 82, 238))", color: "white", border: "none",  borderRadius: "999px", 
              fontSize: "1rem", cursor: "pointer", transition: "transform 0.2s ease", fontWeight: "600", textDecoration: "none", width: '40vw', textAlign: 'center' 
            }}
          >
            Sign Up
          </NavLink>
        </div> {}
      </main>
  );
};
export default UserNav;