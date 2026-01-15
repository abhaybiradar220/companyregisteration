import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OTPVerify from "./pages/OTPVerify";
import CompanySetup from "./pages/CompanySetup";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/login" element={<Login />} />
        
       
        <Route path="/register" element={<Register />} />
        
        
        <Route path="/otp-verify" element={<OTPVerify />} />
        
       
        <Route path="/setup-company" element={<CompanySetup />} />
        
       
        <Route path="/dashboard" element={<Dashboard />} />

        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;