import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Lock } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', { username, password });
      alert('Registration successful. Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="bg-white p-8 rounded-3xl shadow-blue-glow w-full max-w-md border-t-4 border-primary">
        <div className="mb-6 flex items-center justify-center gap-3 text-primary">
          <UserPlus size={28} />
          <h2 className="text-2xl font-bold">Register First User</h2>
        </div>
        {error && <div className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">{error}</div>}
        <form onSubmit={handleRegister}>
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
          <div className="mb-4">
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
          <div className="mb-6">
            <label className="block text-dark-gray mb-2">Confirm Password</label>
            <div className="flex items-center rounded-2xl border border-gray-300 bg-slate-50 px-3 py-2 focus-within:border-shadow-blue">
              <Lock size={18} className="text-slate-500" />
              <input
                type="password"
                className="ml-2 w-full bg-transparent outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="w-full rounded-2xl bg-primary px-5 py-3 text-white hover:bg-dark-gray transition-colors">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-dark-gray">
          Already have an account?{' '}
          <Link to="/login" className="text-shadow-blue hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
