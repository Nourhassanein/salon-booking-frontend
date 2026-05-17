import { useState } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const register = async () => {
    try {
      console.log("REGISTER DATA:", form);

      await api.post("/auth/register", form);

      alert("Registered successfully");

      navigate("/login");

    } catch (err) {
      console.log("REGISTER ERROR:", err.response?.data || err.message);
      alert("Error registering");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>Register</h2>

        <input
          name="name"
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="password"
          type="password"
          onChange={handleChange}
          placeholder="Password"
        />

        <button onClick={register}>
          Register
        </button>

        <div className="auth-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;