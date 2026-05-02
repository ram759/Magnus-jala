import React, { useState, useEffect } from "react";
import axios from "axios"; 
import { useNavigate, Link } from "react-router-dom";

function Search() {
  const navigate = useNavigate();

  const [nameInput, setNameInput] = useState("");
  const [mobileInput, setMobileInput] = useState("");
  const [allEmployees, setAllEmployees] = useState([]);

  // --- NEW: PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10; // Change this number to show more/less rows per page!

  const fetchAllEmployees = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/employees/search", {
        params: { name: "", mobile: "" }
      });
      setAllEmployees(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchAllEmployees();
  }, []);

  // --- 1. FILTER THE EMPLOYEES FIRST ---
  const filteredEmployees = allEmployees.filter((emp) => {
    const firstName = emp.firstName ? emp.firstName.toLowerCase() : "";
    const lastName = emp.lastName ? emp.lastName.toLowerCase() : "";
    const mobile = emp.mobile ? String(emp.mobile) : ""; 

    const searchName = nameInput.toLowerCase();
    const searchMobile = mobileInput;

    const matchesName = firstName.includes(searchName) || lastName.includes(searchName);
    const matchesMobile = mobile.includes(searchMobile);

    return matchesName && matchesMobile;
  });

  // --- 2. NEW: CALCULATE PAGINATION ---
  // Reset to page 1 whenever the user types in the search box
  useEffect(() => {
    setCurrentPage(1);
  }, [nameInput, mobileInput]);

  // Figure out exactly which 10 records to show right now
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredEmployees.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredEmployees.length / recordsPerPage) || 1;

  const handleClearClick = () => {
    setNameInput("");
    setMobileInput("");
    setCurrentPage(1); // Reset page on clear
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await axios.delete(`http://localhost:8080/api/employees/delete/${id}`);
        alert("Employee deleted successfully!");
        fetchAllEmployees(); 
      } catch (error) {
        console.error("Error deleting:", error);
        alert("Failed to delete employee.");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 style={{ margin: 0, color: "#333" }}>Employee <small style={{ fontSize: "14px", color: "#777" }}>Search</small></h3>
        <div style={{ fontSize: "12px", color: "#777" }}>
          <i className="fa fa-home"></i> Home &gt; Employee &gt; Search
        </div>
      </div>

      {/* Search Criteria Box */}
      <div style={{ backgroundColor: "white", padding: "15px", borderRadius: "3px", borderTop: "3px solid #00c0ef", marginBottom: "20px", boxShadow: "0 1px 1px rgba(0,0,0,0.1)" }}>
        <div className="d-flex justify-content-between align-items-center" style={{ borderBottom: "1px solid #f4f4f4", paddingBottom: "10px", marginBottom: "15px" }}>
          <h5 style={{ margin: 0 }}>Search Employee</h5>
          <Link to="/create" className="btn btn-info btn-sm" style={{ backgroundColor: "#00c0ef", borderColor: "#00acd6", color: "white" }}>
            Add Employee
          </Link>
        </div>
        
        <div className="row align-items-end">
          <div className="col-md-3 mb-3">
            <label style={{ fontWeight: "bold", fontSize: "12px", color: "#333" }}>Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Employee Name" 
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)} 
            />
          </div>
          <div className="col-md-3 mb-3">
            <label style={{ fontWeight: "bold", fontSize: "12px", color: "#333" }}>Mobile No</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Mobile No" 
              value={mobileInput}
              onChange={(e) => setMobileInput(e.target.value)} 
            />
          </div>
          <div className="col-md-6 mb-3">
            <button className="btn btn-success me-2" style={{ backgroundColor: "#00a65a", borderColor: "#008d4c" }}>Search</button>
            <button onClick={handleClearClick} className="btn btn-danger" style={{ backgroundColor: "#dd4b39", borderColor: "#d73925" }}>Clear</button>
          </div>
        </div>
      </div>

      {/* Results Table Box */}
      <div style={{ backgroundColor: "white", borderRadius: "3px", borderTop: "3px solid #d2d6de", boxShadow: "0 1px 1px rgba(0,0,0,0.1)", paddingBottom: "15px" }}>
        <div className="table-responsive" style={{ padding: "10px" }}>
          <table className="table table-bordered table-striped table-hover" style={{ fontSize: "14px", marginTop: "10px", marginBottom: "0" }}>
            <thead>
              <tr style={{ backgroundColor: "#f9f9f9" }}>
                <th>First Name ↕</th>
                <th>Last Name ↕</th>
                <th>Mobile No ↕</th>
                <th>Email Id ↕</th>
                <th>Gender</th>
                <th>Birth Date ↕</th>
                <th>Country ↕</th>
                <th>City ↕</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* NOTE: We now loop through currentRecords (the sliced 10 items) */}
              {currentRecords.length > 0 ? (
                currentRecords.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.firstName}</td>
                    <td>{emp.lastName}</td>
                    <td>{emp.mobile}</td> 
                    <td>{emp.email}</td>
                    <td className="text-center">
                      {emp.gender === "Male" ? "🚹" : emp.gender === "Female" ? "🚺" : "-"}
                    </td>
                    <td>{emp.dateOfBirth}</td>
                    <td>{emp.country}</td>
                    <td>{emp.city}</td>
                    <td>
                      <button 
                        onClick={() => navigate("/create", { state: { editData: emp } })} 
                        className="btn btn-success btn-sm me-1" 
                        style={{ backgroundColor: "#00a65a", borderColor: "#008d4c", padding: "2px 8px" }}>
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(emp.id)} 
                        className="btn btn-danger btn-sm" 
                        style={{ backgroundColor: "#dd4b39", borderColor: "#d73925", padding: "2px 8px" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center" style={{ padding: "20px" }}>No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* --- 3. NEW: PAGINATION CONTROLS (Bottom Right) --- */}
        {filteredEmployees.length > 0 && (
          <div className="d-flex justify-content-end align-items-center" style={{ paddingRight: "15px", marginTop: "10px" }}>
            <button 
              className="btn btn-sm" 
              style={{ backgroundColor: "#f4f4f4", border: "1px solid #ddd", marginRight: "5px", color: currentPage === 1 ? "#999" : "#333" }}
              onClick={() => setCurrentPage(1)} 
              disabled={currentPage === 1}>
              First
            </button>
            <button 
              className="btn btn-sm" 
              style={{ backgroundColor: "#f4f4f4", border: "1px solid #ddd", marginRight: "10px", color: currentPage === 1 ? "#999" : "#333" }}
              onClick={() => setCurrentPage(currentPage - 1)} 
              disabled={currentPage === 1}>
              Previous
            </button>
            
            <span style={{ fontSize: "13px", color: "#555", marginRight: "10px" }}>
              <input 
                type="text" 
                value={currentPage} 
                readOnly 
                style={{ width: "35px", textAlign: "center", border: "1px solid #ccc", padding: "2px", borderRadius: "2px" }} 
              />
              {" "} of {totalPages} Pages
            </span>

            <button 
              className="btn btn-sm" 
              style={{ backgroundColor: "#f4f4f4", border: "1px solid #ddd", marginRight: "5px", color: currentPage === totalPages ? "#999" : "#333" }}
              onClick={() => setCurrentPage(currentPage + 1)} 
              disabled={currentPage === totalPages}>
              Next
            </button>
            <button 
              className="btn btn-sm" 
              style={{ backgroundColor: "#f4f4f4", border: "1px solid #ddd", color: currentPage === totalPages ? "#999" : "#333" }}
              onClick={() => setCurrentPage(totalPages)} 
              disabled={currentPage === totalPages}>
              Last
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Search;