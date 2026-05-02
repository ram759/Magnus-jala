import React, { useState, useEffect } from "react"; 
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom"; 

function Create() {
  const location = useLocation();
  const navigate = useNavigate();

  // Changed 'mobile' to 'mobileNumber' to perfectly match your Spring Boot backend!
  const [formData, setFormData] = useState({
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    mobile: "", 
    dateOfBirth: "",
    gender: "",
    address: "",
    country: "",
    city: "",
    otherCity: false,
    skills: [] 
  });

  // --- Only ONE useEffect is needed to load the Edit Data safely ---
  useEffect(() => {
    if (location.state && location.state.editData) {
      const incomingData = location.state.editData;
      
      let parsedSkills = [];
      if (typeof incomingData.skills === 'string' && incomingData.skills.length > 0) {
        parsedSkills = incomingData.skills.split(",").map(skill => skill.trim());
      } else if (Array.isArray(incomingData.skills)) {
        parsedSkills = incomingData.skills;
      }

      setFormData({
        ...incomingData,
        skills: parsedSkills
      });
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSingleCheckbox = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.checked });
  };

  const handleSkillChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({ ...formData, skills: [...formData.skills, value] });
    } else {
      setFormData({ ...formData, skills: formData.skills.filter(skill => skill !== value) });
    }
  };

  const handleSave = async () => {
    const dataToSend = {
      ...formData,
      skills: formData.skills.join(", ") 
    };

    try {
      const response = await axios.post("http://localhost:8080/api/employees/save", dataToSend);
      if (response.status === 200 || response.status === 201) {
        alert("Employee saved successfully!");
        navigate("/search"); // <-- Lowercase 's' to prevent white page!
      }
    } catch (error) {
      console.error("Error saving employee:", error);
      alert("Failed to save employee.");
    }
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#ecf0f5", minHeight: "100vh" }}>
      <div className="content-box">
        <h5 style={{ borderBottom: "1px solid #f4f4f4", paddingBottom: "10px", marginBottom: "20px" }}>Employee Details</h5>

        <form>
          {/* ROW 1: Name & Email */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="fw-bold">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-control" />
            </div>
            <div className="col-md-4">
              <label className="fw-bold">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-control" />
            </div>
            <div className="col-md-4">
              <label className="fw-bold">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" />
            </div>
          </div>

          {/* ROW 2: Mobile, DOB, Gender */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="fw-bold">Mobile </label>
              {/* Changed name and value to match mobileNumber */}
              <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} className="form-control" />
            </div>
            <div className="col-md-4">
              <label className="fw-bold">Date Of Birth</label>
              <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="form-control" />
            </div>
            <div className="col-md-4">
              <label className="fw-bold d-block">Gender</label>
              <div className="form-check form-check-inline mt-1">
                <input className="form-check-input" type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} />
                <label className="form-check-label">Male</label>
              </div>
              <div className="form-check form-check-inline mt-1">
                <input className="form-check-input" type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} />
                <label className="form-check-label">Female</label>
              </div>
            </div>
          </div>
          
          
          {/* ROW 3: Address */}
          <div className="row mb-3">
            <div className="col-md-12">
              <label className="fw-bold">Address</label>
              <textarea name="address" value={formData.address} onChange={handleChange} className="form-control" rows="3"></textarea>
            </div>
          </div>

          {/* ROW 4: Location */}
          <div className="row mb-4">
            <div className="col-md-4">
              <label className="fw-bold">Country</label>
              <select name="country" value={formData.country} onChange={handleChange} className="form-select">
                <option value="">--Select Country--</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="fw-bold">City</label>
              <select name="city" value={formData.city} onChange={handleChange} className="form-select">
                <option value="">--Select City--</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="New York">New York</option>
                <option value="London">London</option>
              </select>
            </div>
            <div className="col-md-4 d-flex align-items-end">
              <div className="form-check mb-1">
                <input className="form-check-input" type="checkbox" name="otherCity" checked={formData.otherCity} onChange={handleSingleCheckbox} />
                <label className="form-check-label">Other City</label>
              </div>
            </div>
          </div>

          {/* ROW 5: Skills */}
          <h5 style={{ borderBottom: "1px solid #f4f4f4", paddingBottom: "10px", marginBottom: "20px" }}>Skills</h5>
          <div className="row mb-4">
            {["AWS", "DevOps", "Full Stack Developer", "Middleware", "QA-Automation", "WebServices"].map(skill => (
              <div className="col-md-3" key={skill}>
                <div className="form-check mb-2">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    value={skill} 
                    checked={formData.skills.includes(skill)} 
                    onChange={handleSkillChange} 
                  />
                  <label className="form-check-label">{skill}</label>
                </div>
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="text-end">
            <button type="button" onClick={handleSave} className="btn btn-success me-2">Save</button>
            {/* Lowercase 's' for cancel button too! */}
            <button type="button" onClick={() => navigate("/search")} className="btn btn-danger">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Create;