// SuperAdmin.js
import React, { useState } from "react";

function SuperAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [college, setCollege] = useState("");

  const handleAddAdmin = () => {
    if (!email || !password || !college) {
      alert("All fields are required!");
      return;
    }

    let admins = JSON.parse(localStorage.getItem("admins")) || [];

    admins.push({
      email,
      password,
      college,
    });

    localStorage.setItem("admins", JSON.stringify(admins));
    alert("Admin created successfully!");
    setEmail("");
    setPassword("");
    setCollege("");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Super Admin Panel</h2>
      <input
        type="email"
        placeholder="Admin Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Admin Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="College Name"
        value={college}
        onChange={(e) => setCollege(e.target.value)}
      />
      <br />
      <button onClick={handleAddAdmin}>Create Admin</button>
    </div>
  );
}

export default SuperAdmin;
