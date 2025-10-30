// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const AdminLogin = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/admin/login", {
//         email,
//         password,
//       });

//       if (res.data.success) {
//         localStorage.setItem("isAdmin", "true");
//         navigate("/admin-dashboard");
//       }
//     } catch (err) {
//       alert("Login failed: " + err.response?.data?.message);
//     }
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
//       <h2>🔐 Admin Login</h2>
//       <input
//         type="email"
//         placeholder="Admin Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         style={{ display: "block", marginBottom: "1rem" }}
//       />
//       <input
//         type="password"
//         placeholder="Admin Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         style={{ display: "block", marginBottom: "1rem" }}
//       />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// };

// export default AdminLogin;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/admin/login', {
        email,
        password,
      });

      if (res.data.success) {
        alert(res.data.message);
        localStorage.setItem('adminId', res.data.adminId);
        localStorage.setItem('isAdmin', 'true');
        navigate('/admin-dashboard');
      } else {
        alert('Invalid credentials');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      <h2>🔐 Admin Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{ padding: '8px', width: '100%', marginBottom: '10px' }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ padding: '8px', width: '100%', marginBottom: '10px' }}
      />
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          width: '100%',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Login
      </button>
    </form>
  );
};

export default AdminLogin;
