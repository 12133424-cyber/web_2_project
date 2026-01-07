import { useState } from "react";
import { API_BASE } from "../api";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [managerCode, setManagerCode] = useState(""); // ✅ optional
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password, managerCode }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Signup failed");
      return;
    }

    // The backend returns role decided by managerCode
    alert(`Account created as: ${data.role}. Please login.`);
    nav("/login");
  };

  return (
    <div className="card">
      <h3>Sign Up</h3>

      <form className="form-grid" onSubmit={submit}>
        <input
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ✅ Optional manager code */}
        <input
          placeholder="Manager Code (optional)"
          value={managerCode}
          onChange={(e) => setManagerCode(e.target.value)}
        />

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}
