import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle, ArrowRightCircle, Trash2, FileText } from 'lucide-react';

const ParkingRecordForm = () => {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [slots, setSlots] = useState([]);
  const [formData, setFormData] = useState({ PlateNumber: '', SlotNumber: '' });
  const [billData, setBillData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [recRes, carRes, slotRes] = await Promise.all([
        axios.get('http://localhost:5000/api/parking-records'),
        axios.get('http://localhost:5000/api/cars'),
        axios.get('http://localhost:5000/api/parking-slots'),
      ]);
      setRecords(recRes.data);
      setCars(carRes.data);
      setSlots(slotRes.data.filter((s) => s.SlotStatus === 'Available'));
    } catch (error) {
      console.error(error);
    }
  };

  const handleEntry = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/parking-records', formData);
      setFormData({ PlateNumber: '', SlotNumber: '' });
      fetchData();
      alert('Entry recorded successfully');
    } catch (error) {
      alert('Error recording entry');
    }
  };

  const handleExit = async (id) => {
    if (window.confirm('Confirm exit and generate bill?')) {
      try {
        const res = await axios.put(`http://localhost:5000/api/parking-records/${id}`);
        setBillData(res.data);
        fetchData();
      } catch (error) {
        alert('Error processing exit');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this record?')) {
      try {
        await axios.delete(`http://localhost:5000/api/parking-records/${id}`);
        fetchData();
      } catch (error) {
        alert('Error deleting record');
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-blue-glow border border-slate-200 relative">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary flex items-center gap-3">
            <FileText size={24} /> Parking Records
          </h2>
          <p className="text-dark-gray">Record entries, track exits, and manage invoices in one place.</p>
        </div>
      </div>

      <form onSubmit={handleEntry} className="mb-8 grid gap-4 md:grid-cols-3">
        <select
          className="rounded-2xl border border-gray-300 bg-slate-50 p-3 focus:border-shadow-blue focus:outline-none"
          required
          value={formData.PlateNumber}
          onChange={(e) => setFormData({ ...formData, PlateNumber: e.target.value })}
        >
          <option value="">Select Car Plate</option>
          {cars.map((c) => (
            <option key={c._id} value={c._id}>
              {c.PlateNumber} - {c.DriverName}
            </option>
          ))}
        </select>

        <select
          className="rounded-2xl border border-gray-300 bg-slate-50 p-3 focus:border-shadow-blue focus:outline-none"
          required
          value={formData.SlotNumber}
          onChange={(e) => setFormData({ ...formData, SlotNumber: e.target.value })}
        >
          <option value="">Select Available Slot</option>
          {slots.map((s) => (
            <option key={s._id} value={s._id}>
              {s.SlotNumber}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-shadow-blue px-5 py-3 text-white hover:bg-dark-gray transition-colors"
        >
          <PlusCircle size={18} /> Record Entry
        </button>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-slate-200">
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="bg-light-gray text-primary">
              <th className="p-4 border">Plate Number</th>
              <th className="p-4 border">Slot Number</th>
              <th className="p-4 border">Entry Time</th>
              <th className="p-4 border">Exit Time</th>
              <th className="p-4 border">Duration</th>
              <th className="p-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr key={rec._id} className="border-b hover:bg-slate-50">
                <td className="p-4 border">{rec.PlateNumber?.PlateNumber}</td>
                <td className="p-4 border">{rec.SlotNumber?.SlotNumber}</td>
                <td className="p-4 border">{new Date(rec.EntryTime).toLocaleString()}</td>
                <td className="p-4 border">{rec.ExitTime ? new Date(rec.ExitTime).toLocaleString() : '-'}</td>
                <td className="p-4 border">{rec.Duration ? rec.Duration + 'hrs' : '-'}</td>
                <td className="p-4 border flex flex-wrap gap-2">
                  {!rec.ExitTime && (
                    <button
                      onClick={() => handleExit(rec._id)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-500"
                    >
                      <ArrowRightCircle size={16} /> Exit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(rec._id)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-3 py-2 text-white hover:bg-red-500"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {billData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl border border-slate-200">
            <div className="mb-6 flex items-center gap-3 text-primary">
              <FileText size={26} />
              <h3 className="text-2xl font-bold">Invoice Summary</h3>
            </div>
            <div className="space-y-3 text-slate-700">
              <p><span className="font-semibold">Entry Time:</span> {new Date(billData.record.EntryTime).toLocaleString()}</p>
              <p><span className="font-semibold">Exit Time:</span> {new Date(billData.record.ExitTime).toLocaleString()}</p>
              <p><span className="font-semibold">Duration:</span> {billData.record.Duration}hrs</p>
              <p><span className="font-semibold">Amount Due:</span> <span className="text-emerald-600 text-lg font-bold">{billData.payment.AmountPaid} RWf</span></p>
            </div>
            <button
              onClick={() => setBillData(null)}
              className="mt-6 w-full rounded-2xl bg-primary px-5 py-3 text-white hover:bg-dark-gray transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParkingRecordForm;
