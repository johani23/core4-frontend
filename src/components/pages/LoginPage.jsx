import React, { useState } from "react";
import { api } from "../../api/client.ts";

export default function LoginPage() {
  const [email, setEmail] = useState("user@local");
  const [password, setPassword] = useState("user123");
  const [msg, setMsg] = useState("");

  async function login() {
    try {
      const r = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem("token", r.token);
      localStorage.setItem("role", r.role);
      setMsg(`Logged in as ${r.role}`);
      window.location.href = r.role === "merchant" ? "/merchant" : (r.role === "admin" ? "/admin/gravity" : "/feed");
    } catch (e) {
      setMsg(String(e.message || e));
    }
  }

  return (
    <div style={{ padding: 20, maxWidth: 520 }}>
      <h2>Login</h2>
      <p>Seeded users: user@local/user123 — merchant@local/merchant123 — admin@local/admin123</p>
      <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="email" style={{ width:"100%", marginBottom:8 }} />
      <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" type="password" style={{ width:"100%", marginBottom:8 }} />
      <button onClick={login}>Login</button>
      <div style={{ marginTop: 12, whiteSpace:"pre-wrap" }}>{msg}</div>
    </div>
  );
}
