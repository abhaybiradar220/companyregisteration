import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CompanySetup = () => {
  const navigate = useNavigate();

  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);
  
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    company_name: "",
    about_us: "",
    logo_url: "", 
    location: "",
    website: "",
    founded_date: "",
    vision: "",
    team_size: "",
    facebook_url: "",
    twitter_url: "",
    linkedin_url: "",
    instagram_url: "", 
    contact_email: "",
    contact_phone: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/company/profile", formData);
      if (res.data.success) {
        alert("🎉 Profile Saved Successfully!");
        navigate("/dashboard");
      }
    } catch (err) {
      alert("Error saving profile: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="setup-container">
      <h2>⚙️ Company Setup (Step {step} of 4)</h2>
      
      
      {step === 1 && (
        <div>
          <h3>Personal Details</h3>
          <label>Company Name</label>
          <input name="company_name" value={formData.company_name} onChange={handleChange} />
          
          <label>About Us</label>
          <textarea name="about_us" value={formData.about_us} onChange={handleChange} />

          <label>Logo URL (Paste image link)</label>
          <input name="logo_url" placeholder="https://..." value={formData.logo_url} onChange={handleChange} />
          
          <button onClick={handleNext}>Next ➡</button>
        </div>
      )}


      {step === 2 && (
        <div>
          <h3>Company Info</h3>
          <label>Location</label>
          <input name="location" value={formData.location} onChange={handleChange} />
          
          <label>Website</label>
          <input name="website" value={formData.website} onChange={handleChange} />
          
          <label>Date of Establishment</label>
          <input type="date" name="founded_date" value={formData.founded_date} onChange={handleChange} />
          
          <label>Vision</label>
          <textarea name="vision" value={formData.vision} onChange={handleChange} />

          <label>Team Size</label>
          <select name="team_size" onChange={handleChange}>
            <option value="">Select Size</option>
            <option value="1-10">1-10</option>
            <option value="10-50">10-50</option>
            <option value="50+">50+</option>
          </select>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={handlePrev} className="secondary">⬅ Back</button>
            <button onClick={handleNext}>Next ➡</button>
          </div>
        </div>
      )}

     
      {step === 3 && (
        <div>
          <h3>Social Media</h3>
          <label>LinkedIn</label>
          <input name="linkedin_url" value={formData.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/..." />
          
          <label>Twitter/X</label>
          <input name="twitter_url" value={formData.twitter_url} onChange={handleChange} placeholder="https://twitter.com/..." />

          
          <label>Facebook</label>
          <input name="facebook_url" value={formData.facebook_url} onChange={handleChange} placeholder="https://facebook.com/..." />

          <label>YouTube</label>
          <input name="instagram_url" value={formData.instagram_url} onChange={handleChange} placeholder="https://youtube.com/..." />

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={handlePrev} className="secondary">⬅ Back</button>
            <button onClick={handleNext}>Next ➡</button>
          </div>
        </div>
      )}

    
      {step === 4 && (
        <div>
          <h3>Contact Info</h3>
          <label>Contact Email</label>
          <input name="contact_email" value={formData.contact_email} onChange={handleChange} />
          
          <label>Contact Phone</label>
          <input name="contact_phone" value={formData.contact_phone} onChange={handleChange} />
          
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={handlePrev} className="secondary">⬅ Back</button>
            <button onClick={handleSubmit} style={{backgroundColor: "green"}}>✅ Finish & Save</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanySetup;