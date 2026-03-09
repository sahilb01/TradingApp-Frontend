import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
      email,
      password,
    });

    console.log("TOKEN:", res.data.token);

    localStorage.setItem("token", res.data.token);

    console.log("STORED:", localStorage.getItem("token"));

    window.location.href = `${import.meta.env.VITE_DASHBOARD_URL}?token=${res.data.token}`;
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary mb-5">Login</button>
      </form>
    </div>
  );
}
