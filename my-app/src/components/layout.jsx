import React, { useState, useEffect } from "react";

import Header from "../Dashboard/header"; 
import Footer from "../Dashboard/footer";
import Sidebar from "../side/side";

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // NEW: A simple function to flip the menu open/closed
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      
      {/* 1. We pass the remote control (toggleSidebar) to the Header! */}
      <Header toggleSidebar={toggleSidebar} />

      {/* 2. Middle Section */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* LEFT: Sidebar Container */}
        <div
          style={{
            width: isSidebarOpen ? "230px" : "0px",
            transition: "width 0.3s ease",
            backgroundColor: "#222d32",
            overflowX: "hidden",
            flexShrink: 0
          }}
        >
          <div style={{ width: "230px" }}>
            <Sidebar />
          </div>
        </div>

        {/* RIGHT: Main Content Area */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#ecf0f5",
            padding: "20px",
            overflowY: "auto",
          }}
        >
          {/* THE BOTTOM MENU BUTTON HAS BEEN REMOVED! */}
          
          {children}

        </div>
      </div>
      
      {/* 3. Bottom Footer */}
      <Footer />
    </div>
  );
}

export default Layout;