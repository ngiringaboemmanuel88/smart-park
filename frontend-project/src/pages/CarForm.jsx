import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Car, PlusCircle } from 'lucide-react';

const CarForm = () => {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState({ PlateNumber: '', DriverName: '', PhoneNumber: '' });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/cars');
      setCars(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/cars', formData);
      setFormData({ PlateNumber: '', DriverName: '', PhoneNumber: '' });
      fetchCars();
      alert('Car registered successfully');
    } catch (error) {
      alert('Error registering car');
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-blue-glow border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
        <div className="flex items-center gap-3 text-primary">
          <Car size={28} />
          <div>
            <h2 className="text-2xl font-bold">Car Management</h2>
            <p className="text-sm text-dark-gray">Register vehicles and drivers for parking access.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input type="text" placeholder="Plate Number" className="p-3 border rounded-xl focus:border-shadow-blue focus:outline-none" required
          value={formData.PlateNumber} onChange={e => setFormData({...formData, PlateNumber: e.target.value})} />
        <input type="text" placeholder="Driver Name" className="p-3 border rounded-xl focus:border-shadow-blue focus:outline-none" required
          value={formData.DriverName} onChange={e => setFormData({...formData, DriverName: e.target.value})} />
        <input type="text" placeholder="Phone Number" className="p-3 border rounded-xl focus:border-shadow-blue focus:outline-none" required
          value={formData.PhoneNumber} onChange={e => setFormData({...formData, PhoneNumber: e.target.value})} />
        <button type="submit" className="flex items-center justify-center gap-2 bg-shadow-blue text-white p-3 rounded-2xl hover:bg-dark-gray transition-colors">
          <PlusCircle size={18} /> Register Car
        </button>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-slate-200">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-light-gray text-primary">
              <th className="p-4 border">Plate Number</th>
              <th className="p-4 border">Driver Name</th>
              <th className="p-4 border">Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index) => (
              <tr key={index} className="border-b hover:bg-slate-50">
                <td className="p-4 border">{car.PlateNumber}</td>
                <td className="p-4 border">{car.DriverName}</td>
                <td className="p-4 border">{car.PhoneNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarForm;
