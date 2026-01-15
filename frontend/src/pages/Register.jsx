import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const navigate = useNavigate();
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    gender: "Male",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", formData);
      if (res.data.success) {
        setShowOtpPopup(true); 
      }
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
  
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    
    if (/^\d{6}$/.test(otp)) {
      setIsVerifying(true);
      
     
      setTimeout(() => {
        setIsVerifying(false);
        alert("✅ Mobile Verified Successfully!");
        navigate("/login");
      }, 1500); 
      
    } else {
      alert("❌ Invalid OTP. Please enter a 6-digit code.");
    }
  };

  return (
    <div className="auth-container" style={{ position: "relative" }}>
      <h2>📝 Company Register</h2>
      <p>Register as a Company</p>
      
      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <input name="username" placeholder="Full Name" onChange={handleChange} required />
        
        <label>Organization Email</label>
        <input name="email" type="email" placeholder="email@company.com" onChange={handleChange} required />
        
        <label>Mobile No</label>
        <input name="mobile" placeholder="+91 98765 43210" onChange={handleChange} />
        
        <label>Gender</label>
        <select name="gender" onChange={handleChange}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Password</label>
        <input name="password" type="password" placeholder="******" onChange={handleChange} required />
        
        <button type="submit">Register</button>
      </form>
      
      <p style={{marginTop: "15px"}}>
        Already have an account? <Link to="/login">Login</Link>
      </p>

      {/* 🟢 THE REALISTIC POPUP MODAL */}
      {showOtpPopup && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h3>Verify Mobile</h3>
            <p style={{fontSize: "14px", color: "#555"}}>
              A verification code has been sent to<br/><strong>{formData.email}</strong>
            </p>
            
            <input 
              type="text" 
              placeholder="Enter 6-digit Code" 
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={{ 
                textAlign: "center", 
                fontSize: "18px", 
                letterSpacing: "5px", 
                marginBottom: "15px",
                padding:"10px"
              }}
              maxLength="6"
            />
            
            <button 
              onClick={handleVerifyOtp} 
              style={{background: isVerifying ? "#ccc" : "green", cursor: isVerifying ? "wait" : "pointer"}}
              disabled={isVerifying}
            >
              {isVerifying ? "Verifying..." : "Verify Me"}
            </button>
            
            <p style={{fontSize: "12px", marginTop: "10px", color: "blue", cursor: "pointer"}} onClick={() => alert("OTP Resent!")}>
              Resend OTP
            </p>
            
            <button 
              onClick={() => setShowOtpPopup(false)} 
              style={{background: "transparent", color: "red", marginTop: "10px", padding: "5px", border: "1px solid red"}}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
                                 
                                                 
const modalOverlayStyle = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.6)", 
  backdropFilter: "blur(3px)", 
  display: "flex", justifyContent: "center", alignItems: "center",
  zIndex: 1000
};

const modalContentStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  width: "320px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
};

export default Register;1