import { Link } from "react-router-dom";

const OTPVerify = () => {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Verify OTP</h2>
      <p>Enter the code sent to your mobile.</p>
      <input type="text" placeholder="123456" />
      <br /><br />
      <button onClick={() => alert("Verified!")}>Verify</button>
      <br />
      <Link to="/login">Skip to Login</Link>
    </div>
  );
};
export default OTPVerify;