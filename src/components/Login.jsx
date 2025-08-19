// src/components/Login.js
import { useState } from "react";
const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add authentication logic here
    alert("Logged in! (Mock)");
  };
  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      <input name="email" placeholder="Email Address" type="email" onChange={handleChange}/>
      <input name="password" placeholder="Password" type="password" onChange={handleChange}/>
      <button className="secondary-btn" type="submit">Login</button>
    </form>
  );
};
export default Login;
