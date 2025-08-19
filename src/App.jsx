// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Welcome from "./components/Welcome";
import Signup from "./components/Signup";
import Login from "./components/Login";
import AccountSettings from "./components/AccountSettings";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((curr) => (curr === "light" ? "dark" : "light"));
  };

  return (
    <BrowserRouter>
      <div className="app-container p-3">
        <div
          className="position-fixed top-0 end-0 p-3"
          style={{ zIndex: 1030 }}
        >
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="themeSwitch"
              checked={theme === "dark"}
              onChange={toggleTheme}
              style={{ cursor: "pointer" }}
            />
            <label
              className="form-check-label ms-2"
              htmlFor="themeSwitch"
              style={{ color: "inherit", fontWeight: 500 }}
            >
              {theme === "light" ? "Light Mode" : "Dark Mode"}
            </label>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/settings" element={<AccountSettings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
