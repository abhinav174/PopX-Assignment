// src/components/Signup.js
import { useState } from "react";
const Signup = () => {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here (API or localStorage)
    alert("Account Created! (Mock)");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Create your PopX account</h2>
      <input name="fullName" placeholder="Full Name" required onChange={handleChange}/>
      <input name="phone" placeholder="Phone number" required onChange={handleChange}/>
      <input name="email" placeholder="Email address" type="email" required onChange={handleChange}/>
      <input name="password" placeholder="Password" type="password" required onChange={handleChange}/>
      <input name="company" placeholder="Company name" onChange={handleChange}/>
      <label>Are you an Agency?*</label>
      <div>
        <label>
          <input type="radio" name="agency" value="Yes" checked={form.agency==="Yes"} onChange={handleChange} />
          Yes
        </label>
        <label>
          <input type="radio" name="agency" value="No" checked={form.agency==="No"} onChange={handleChange} />
          No
        </label>
      </div>
      <button className="primary-btn" type="submit">Create Account</button>
    </form>
  );
};
export default Signup;
