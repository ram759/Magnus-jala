import React, { useState } from "react";
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'; 

function Register(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    
    function handleSubmit(e){
        e.preventDefault();
        if (email==="ram@gmail.com" && password==="ram@1#") {
            window.location.href="/Home";
        } else {
            alert("Invalid email or password");
        }
    }
    
    return(
        <div>
            <div style={{marginTop:"3%"}}>
                <h1 style={{ textAlign: "center", fontSize:"35px", fontWeight:"bold" }}>JALA Academy</h1>
                <h6 style={{ textAlign: "center", fontSize:"18px" }}>Use the below details to login</h6>
                <h6 style={{ textAlign: "center", fontSize:"14px" }}>Email: training@jalaacademy.com</h6>
                <h6 style={{ textAlign: "center", fontSize:"14px" }}>Password: jobprogram</h6>
                <div className="notice-banner" style={{background:"yellow", padding:"10px"}}>
                    <h5 style={{ textAlign: "center", fontWeight:"bold", fontSize:"15px", margin: 0 }}>Learn everything on Real-Time Scenarios. FREE for all.</h5>
                </div>
            </div>

            <div className="register-form-container">
                <Form onSubmit={handleSubmit}>
                    <h6 style={{textAlign:"center", marginBottom:"30px", fontWeight:"bold"}}>Sign in</h6>
                    <Form.Group as={Row} className="mb-3" controlId="exampleForm.ControlInput1">
                        <Col sm="12">
                            <Form.Control type="email" value={email} placeholder="Enter Email or Mobile No" onChange={(e) => setEmail(e.target.value)} />
                        </Col>
                    </Form.Group>
                    
                    <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
                        <Col sm="12">
                            <Form.Control type="password" value={password} placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
                        </Col>
                    </Form.Group>
        
                    <div>
                        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                            <Form.Check type="checkbox" id="default-checkbox" label="Remember Me" />
                            <button type="submit" className="btn btn-primary">Sign in</button>
                        </div>
                        
                        <h5 style={{ textAlign: "center", fontSize:"15px", marginTop:"20px" }}>-OR-</h5>
                        
                        <div style={{display:"flex", justifyContent:"center", alignItems:"center", backgroundColor:"#3b5998", width:"100%", height:"50px", marginTop:"20px", fontSize:"15px", color:"white", cursor:"pointer"}}>
                            Forget Password
                        </div>
                        
                        <div>
                            <a href="register" style={{width:"100%", height:"50px", textDecoration:"none", textAlign:"center", fontSize:"15px", display:"flex", justifyContent:"center", alignItems:"center", marginTop:"20px"}}>Admin Login</a>
                        </div>
                    </div>
                </Form>
            </div>
            
            <footer style={{ textAlign: "center", fontSize:"14px", marginTop:"20px", backgroundColor:"#26a9d1", color:"white", padding:"15px", margin:"0 5% 20px 5%", borderRadius:"4px"}} >
                JALA Academy offers Job Guaranteed Programs for Freshers to 12 years’ experience on Full Stack Development / Automation Testing / Dev-Ops / QA/ SDET/Cyber Security / RPA / Cloud Technologies. Training would be completely on live Project scenarios Read our website JALA Academy for more details : https://jalaacademy.com/
            </footer>
        </div>
    );
}

export default Register;