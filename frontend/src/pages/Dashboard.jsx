import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/company/profile");
        if (res.data.success) {
          setProfile(res.data.profile);
        }
      } catch (err) {
        console.error("Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <div style={{padding: "40px"}}>Loading your dashboard...</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h1>📊 Company Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: "10px 20px", background: "red", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Logout
        </button>
      </div>

      {profile ? (
        <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "30px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
          
          {/* Header Section */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px", borderBottom: "1px solid #eee", paddingBottom: "20px" }}>
            <img 
              src={profile.logo_url || "https://via.placeholder.com/100"} 
              alt="Logo" 
              style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" }}
            />
            <div>
              <h2 style={{ margin: 0 }}>{profile.company_name}</h2>
              <p style={{ color: "gray", margin: "5px 0" }}>{profile.location} • {profile.industry}</p>
              <a href={profile.website} target="_blank" rel="noreferrer" style={{ color: "blue" }}>{profile.website}</a>
            </div>
          </div>

          {/* Details Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
            <div>
              <h3>🏢 About Us</h3>
              <p>{profile.about_us}</p>
              <p><strong>Founded:</strong> {profile.founded_date ? new Date(profile.founded_date).toLocaleDateString() : "N/A"}</p>
              <p><strong>Team Size:</strong> {profile.team_size}</p>
            </div>
            
            <div>
              <h3>🎯 Vision</h3>
              <p>{profile.vision}</p>
            </div>
          </div>

          {/* Contact Section */}
          <div style={{ marginTop: "20px", background: "#f9f9f9", padding: "15px", borderRadius: "5px" }}>
            <h3>📞 Contact</h3>
            <p><strong>Email:</strong> {profile.contact_email}</p>
            <p><strong>Phone:</strong> {profile.contact_phone}</p>
            <div style={{ marginTop: "10px" }}>
              {profile.linkedin_url && <a href={profile.linkedin_url} style={{ marginRight: "10px" }}>LinkedIn</a>}
              {profile.twitter_url && <a href={profile.twitter_url} style={{ marginRight: "10px" }}>Twitter</a>}
              {profile.facebook_url && <a href={profile.facebook_url}>Facebook</a>}
            </div>
          </div>

        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <h3>Welcome! 👋</h3>
          <p>You haven't set up your company profile yet.</p>
          <button 
            onClick={() => navigate("/setup-company")}
            style={{ padding: "10px 20px", background: "blue", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            Setup Profile Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;