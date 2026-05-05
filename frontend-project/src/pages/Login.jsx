import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, User, Lock } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.user.username);
      window.location.href = '/';
    } catch (error) {
      setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="bg-white p-8 rounded-3xl shadow-blue-glow w-full max-w-md border-t-4 border-primary">
        <div className="mb-6 flex items-center justify-center gap-3 text-primary">
          <LogIn size={28} />
          <h2 className="text-2xl font-bold">SmartPark Login</h2>
        </div>
        {error && <div className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-dark-gray mb-2">Username</label>
            <div className="flex items-center rounded-2xl border border-gray-300 bg-slate-50 px-3 py-2 focus-within:border-shadow-blue">
              <User size={18} className="text-slate-500" />
              <input
                type="text"
                className="ml-2 w-full bg-transparent outline-none"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-dark-gray mb-2">Password</label>
            <div className="flex items-center rounded-2xl border border-gray-300 bg-slate-50 px-3 py-2 focus-within:border-shadow-blue">
              <Lock size={18} className="text-slate-500" />
              <input
                type="password"
                className="ml-2 w-full bg-transparent outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-primary text-white p-3 rounded-2xl hover:bg-dark-gray transition-colors">
            Login
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-dark-gray">
          No account yet?{' '}
          <Link to="/register" className="text-shadow-blue hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
