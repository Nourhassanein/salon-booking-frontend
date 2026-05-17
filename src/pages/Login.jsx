import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const login = async () => {
    try {
      console.log("LOGIN REQUEST:", form);

      const res = await api.post("/auth/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      const user = res.data.user;

      if (!user) {
        alert("Invalid response from server");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "true");

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data || err.message);
      alert("Invalid login");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>Login</h2>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={login}>
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;