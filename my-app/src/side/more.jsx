import React from "react";
import { Link } from "react-router-dom";
function More({ setPage }) {
    return (


    <div 
                style={menuStyle("more")} 
                // When clicked, flip the switch! If it was false, make it true. If true, make it false.
                onClick={() => setIsEmployeeOpen(!isEmployeeOpen)}
            >
                👥 more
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

}

export default More;