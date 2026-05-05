import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CarForm from './pages/CarForm';
import ParkingSlotForm from './pages/ParkingSlotForm';
import ParkingRecordForm from './pages/ParkingRecordForm';
import PaymentView from './pages/PaymentView';
import ReportsView from './pages/ReportsView';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <div className="min-h-screen bg-light-gray">
        {isAuthenticated && <Navbar />}
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/cars" element={isAuthenticated ? <CarForm /> : <Navigate to="/login" />} />
            <Route path="/slots" element={isAuthenticated ? <ParkingSlotForm /> : <Navigate to="/login" />} />
            <Route path="/records" element={isAuthenticated ? <ParkingRecordForm /> : <Navigate to="/login" />} />
            <Route path="/payments" element={isAuthenticated ? <PaymentView /> : <Navigate to="/login" />} />
            <Route path="/reports" element={isAuthenticated ? <ReportsView /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
