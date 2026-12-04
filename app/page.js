

"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b1120",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial"
    }}>
      <section style={{
        width: "360px",
        padding: "40px",
        background: "#151f32",
        borderRadius: "18px"
      }}>
        <h1 style={{fontSize: "32px"}}>LeadFlow</h1>
        <p style={{color: "#94a3b8"}}>
          Customer Management Platform
        </p>

        <h2>Welcome Back</h2>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button style={buttonStyle} type="submit">
            Sign In
          </button>
        </form>

        <p style={{color: "#94a3b8", fontSize: "12px"}}>
          Secure customer management.
        </p>
      </section>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  margin: "10px 0 20px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#0b1120",
  color: "white",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};
