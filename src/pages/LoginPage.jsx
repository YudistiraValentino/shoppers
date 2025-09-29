import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // <-- Tambahkan Link

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@mail.com' && password === 'password123') {
      navigate('/admin/dashboard'); 
    } else {
      alert('Email atau password salah!');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        {/* ... input email dan password ... */}
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="admin@mail.com"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="password123"
          />
        </div>
        <button type="submit" className="w-full py-2 text-white bg-gray-800 rounded-lg hover:bg-gray-700">
          Login
        </button>

        {/* --- TAMBAHAN BARU DI SINI --- */}
        <div className="text-center mt-4">
          <Link to="/" className="text-sm text-gray-500 hover:text-black hover:underline">
            Kembali ke beranda
          </Link>
        </div>
        
      </form>
    </div>
  );
};

export default LoginPage;