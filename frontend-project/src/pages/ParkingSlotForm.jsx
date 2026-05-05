import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, PlusSquare } from 'lucide-react';

const ParkingSlotForm = () => {
  const [slots, setSlots] = useState([]);
  const [slotNumber, setSlotNumber] = useState('');

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/parking-slots');
      setSlots(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/parking-slots', { SlotNumber: slotNumber });
      setSlotNumber('');
      fetchSlots();
      alert('Parking Slot added successfully');
    } catch (error) {
      alert('Error adding slot');
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-blue-glow border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
        <div className="flex items-center gap-3 text-primary">
          <MapPin size={28} />
          <div>
            <h2 className="text-2xl font-bold">Parking Slot Management</h2>
            <p className="text-sm text-dark-gray">Add new slots and monitor availability in a modern dashboard.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Slot Number (e.g. A1)"
          className="p-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-shadow-blue"
          required
          value={slotNumber}
          onChange={(e) => setSlotNumber(e.target.value)}
        />
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-shadow-blue px-5 py-3 text-white hover:bg-dark-gray transition-colors">
          <PlusSquare size={18} /> Add Slot
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {slots.map((slot) => (
          <div
            key={slot._id}
            className={`rounded-3xl p-5 text-center font-semibold text-white shadow-md ${slot.SlotStatus === 'Available' ? 'bg-emerald-600' : 'bg-rose-600'}`}
          >
            <div className="text-3xl">{slot.SlotNumber}</div>
            <div className="mt-2 text-sm opacity-90">{slot.SlotStatus}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParkingSlotForm;
