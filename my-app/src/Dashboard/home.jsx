import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./footer";
import Header from "./header";
import Side from "../side/side";
// IMPORT YOUR NEW CREATE PAGE HERE
import Create from "../employees/create";
import Search from "../employees/search";

function Home(){
  // 1. Sidebar visibility state
  const [showSidebar, setShowSidebar] = useState(window.innerWidth > 768);
  
  // 2. NEW: State to remember which page to show on the right side.
  // It defaults to "dashboard" when you first log in.
  const [page, setPage] = useState("dashboard"); 
  
  const navigate = useNavigate();

  // Automatically hide the sidebar when loading on a mobile screen
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setShowSidebar(false);
      } else {
        setShowSidebar(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ overflowX: "hidden" }}>
      
      {/* Header Section */}
     

      {/* Main Content Section */}
      <div className="body-container">
        
        {/* Sidebar Container */}
        

        {/* Right-Side Main Content */}
        <div className="main-content-wrapper" style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
            
            {/* DYNAMIC CONTENT RENDERING */}
            
            {/* If the 'page' state is "dashboard" (Home), show this content */}
            {page === "dashboard" && (
              <>
                <h1 style={{ color: "black", textAlign: "center", marginTop:"20px", marginBottom:"30px" }}>Welcome to JALA Academy</h1>
                <h6 style={{ color: "black", textAlign: "center", marginBottom:"40px" }}>The world's best up-skilling academy</h6>
                <h6 style={{ color: "black", textAlign: "center", fontWeight:"bold", marginBottom:"20px", fontSize:"14px" }}>
                  Do you want to learn Selenium/cucumber Automation completely with Practical Scenarios in 7 Days? Use this website to find all the scenarios at one place.
                </h6>
                <h6 style={{ color: "black", textAlign: "center", fontWeight:"bold", marginBottom:"30px", fontSize:"14px" }}>
                  To understand or test RESTful APIs, use the JALA Academy FREE live APIs. Search on Google with the keyword "JALA Academy Postman APIs"
                </h6>
            
                <div className="content-box">
                    <p>You learn Everything by doing projects if you are very serious to get a software job in 90 days <a href="http://jalatechnologies.com">http://jalatechnologies.com</a></p>
                    <p>Don't forget to read our website JALA Academy completely to know more opportunities</p>
                </div>

                <div className="content-box">
                    If you are a working professional, Up-skill with JALA Academy Job Guarantee Programs to keep your Job secure for 10 Years
                </div>
              </>
            )}

            {/* If the 'page' state is "create", show the Create Component! */}
            {page === "create" && (
              <Create />
            )}

            {/* If the 'page' state is "search", show a temporary placeholder! */}
            {page === "search" && (
              <Search/>
            )}

            <br />
        </div>
      </div>
      
      {/* Footer Section */}
      
    </div>
  );
}

export default Home;