// 1. We must import 'useState' from React to remember if our menu is open or closed
import React, { useState } from "react";
import { Link } from "react-router-dom";
function Sidebar({ setPage }) {

  // This state remembers which main menu item is currently highlighted (active)
  const [active, setActive] = useState("home");
  
  // NEW: This state remembers if the "Employee" dropdown list is open or closed.
  // It starts as 'false' (closed) when the page first loads.
  const [isEmployeeOpen, setIsEmployeeOpen] = useState(false);

  // A helper function to style the main menu buttons
  const menuStyle = (menu) => ({
    padding: "12px 20px",            
    cursor: "pointer",   
    display: "flex",                 
    alignItems: "center",            
    color: active === menu ? "#fff" : "#ccc",   
    backgroundColor: active === menu ? "#2c3e50" : "transparent" 
  });

  // NEW: A helper function to style the SUB-MENU buttons (Create, Search)
  const subMenuStyle = (menu) => ({
    padding: "10px 20px 10px 50px", // 50px left padding indents it so it looks like a sub-list
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontSize: "14px",               // Slightly smaller text for sub-items
    color: active === menu ? "#fff" : "#aaa",
    backgroundColor: active === menu ? "#34495e" : "transparent",
  });

  return (
    <div style={{
      width: "100%",               
      minHeight: "100%",           
      display: "flex",
      flexDirection: "column",
      backgroundColor: "#1f2d3d",  // Ensure background color covers the whole sidebar
      color: "white"
    }}>

      {/* --- User Profile Section --- */}
      <div style={{ padding: "15px", borderBottom: "1px solid #444" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#ccc", marginRight: "10px" }}></div>
          <div>
            <div>Guest User</div>
            <div style={{ fontSize: "12px", color: "#aaa" }}>User</div>
          </div>
        </div>
      </div>

      {/* --- Home Button --- */}
      <Link to="/home" style={{ textDecoration: "none" }}>
        <div 
          style={menuStyle("home")} 
          onClick={() => { setActive("home"); if(setPage) setPage("home"); }}
        >
          <i className="fa fa-home"></i><span style={{ marginLeft: "10px", color:"white" }}>  
            🏠 Home
          </span>
        </div>
      </Link>

      {/* --- Employee Main Button --- */}
      <div 
        style={menuStyle("employee")} 
        // When clicked, flip the switch! If it was false, make it true. If true, make it false.
        onClick={() => setIsEmployeeOpen(!isEmployeeOpen)}
      >
        👥 Employee
        {/* If the menu is open, show a down arrow (⌄). If closed, show a right arrow (›) */}
        <span style={{ marginLeft: "auto", fontSize: "16px" }}>
          {isEmployeeOpen ? "⌄" : "›"}
        </span>
      </div>

      {/* --- Employee SUB-LIST (Create & Search) --- */}
      {/* The '&&' means: ONLY show this <div> if 'isEmployeeOpen' is true */}
      {isEmployeeOpen && (
        <div style={{ backgroundColor: "#1a252f" }}> {/* Slightly darker background for the list */}
          
          {/* Create Button */}
          <div 
            style={subMenuStyle("create")} 
            onClick={() => { setActive("create"); if(setPage) setPage("create"); }}
          >
<Link to="/create">
  <i className="fa fa-plus"></i><span style ={{color:"white",textDecoration:"none",}}> Create</span>
</Link>
          </div>
          {/* Search Button */}
          <div 
            style={subMenuStyle("search")} 
            onClick={() => { setActive("search"); if(setPage) setPage("search"); }}
          >
            <Link to="/search">
  <i className="fa fa-search"></i> <span style ={{color:"white",textDecoration:"none"}}>Search</span>
</Link>
          </div>

        </div>
      )}

      {/* --- More Button --- */}
      <div 
        style={menuStyle("more")} 
        onClick={() => setActive("more")}
      >
        📋 More
        <span style={{ marginLeft: "auto" }}>›</span>
      </div>

      {/* --- Settings Button --- */}
      <div
        style={menuStyle("settings")} 
        onClick={() => setActive("settings")}
      >
        ⚙️ Settings
        <span style={{ marginLeft: "auto" }}>›</span>
      </div>

    </div>
  );
}

export default Sidebar;