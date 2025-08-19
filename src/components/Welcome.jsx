// src/components/Welcome.js
import { Link } from "react-router-dom";
const Welcome = () => (
  <div className="welcome-container">
    <h2>Welcome to PopX</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
    <Link to="/signup">
      <button className="primary-btn">Create Account</button>
    </Link>
    <Link to="/login">
      <button className="secondary-btn">Already Registered? Login</button>
    </Link>
  </div>
);
export default Welcome;
