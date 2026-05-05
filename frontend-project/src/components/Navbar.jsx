import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Car, MapPin, ClipboardList, DollarSign, BarChart3, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="bg-rich-black text-white p-4 shadow-blue-glow mb-6 border-b border-blue-900">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-wider text-white">
          <Home size={20} />
          SmartPark PSSMS
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link to="/cars" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-950/50 transition-colors">
            <Car size={16} /> Cars
          </Link>
          <Link to="/slots" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-950/50 transition-colors">
            <MapPin size={16} /> Slots
          </Link>
          <Link to="/records" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-950/50 transition-colors">
            <ClipboardList size={16} /> Records
          </Link>
          <Link to="/payments" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-950/50 transition-colors">
            <DollarSign size={16} /> Payments
          </Link>
          <Link to="/reports" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-950/50 transition-colors">
            <BarChart3 size={16} /> Reports
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-600/80 hover:bg-red-500 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
