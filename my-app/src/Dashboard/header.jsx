import React from "react";
import { Link, useNavigate } from "react-router-dom"; 

// Don't forget to keep 'toggleSidebar' if you added it in the last step!
function Header({ toggleSidebar }) {
  const navigate = useNavigate(); // <-- 1. Initialize navigate

  // 2. Create the logout function
  const handleLogout = () => {
    // You can clear any saved user data/tokens here if you have them!
    
    // 3. Send the user to the Register page (or "/login" if you make one)
    navigate("/"); 
  };

  return (
    <div style={{ backgroundColor: "#3c8dbc", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" }}>
      
      {/* LEFT SIDE: Logo & Menu Button */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        {/* The Menu button from the previous step */}
        <button 
          onClick={toggleSidebar} 
          style={{ backgroundColor: "transparent", border: "1px solid white", color: "white", padding: "5px 10px", borderRadius: "3px", cursor: "pointer" }}
        >
          ☰ Menu
        </button>
        
        {/* Clicking the Logo takes you home */}
        <Link to="/home" style={{ color: "white", textDecoration: "none", fontSize: "20px", fontWeight: "bold" }}>
          Magnus
        </Link>
      </div>

      {/* RIGHT SIDE: Logout Button */}
      <div>
        {/* 4. Attach the onClick function to your Logout button/link! */}
        <button 
          onClick={handleLogout} 
          style={{ backgroundColor: "transparent", border: "none", color: "white", cursor: "pointer", fontWeight: "bold" }}
        >
          Logout 🔓
        </button>
      </div>
      
    </div>
  );
}

export default Header;