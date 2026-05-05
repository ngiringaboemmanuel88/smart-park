import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Car, MapPin, ClipboardList, DollarSign, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const username = localStorage.getItem('username');
  const [stats, setStats] = useState({ cars: 0, slots: 0, occupied: 0, records: 0, payments: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [carsRes, slotsRes, recordsRes, paymentsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/cars'),
          axios.get('http://localhost:5000/api/parking-slots'),
          axios.get('http://localhost:5000/api/parking-records'),
          axios.get('http://localhost:5000/api/payments'),
        ]);

        const slotData = slotsRes.data;
        const occupiedCount = slotData.filter((slot) => slot.SlotStatus === 'Occupied').length;

        setStats({
          cars: carsRes.data.length,
          slots: slotData.length,
          occupied: occupiedCount,
          records: recordsRes.data.length,
          payments: paymentsRes.data.length,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);

  const overviewCards = [
    {
      label: 'Registered Cars',
      value: stats.cars,
      icon: <Car size={28} />,
      color: 'bg-blue-600',
    },
    {
      label: 'Parking Slots',
      value: stats.slots,
      icon: <MapPin size={28} />,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Occupied',
      value: stats.occupied,
      icon: <ClipboardList size={28} />,
      color: 'bg-slate-700',
    },
    {
      label: 'Payments Processed',
      value: stats.payments,
      icon: <DollarSign size={28} />,
      color: 'bg-slate-800',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="bg-gradient-to-r from-rich-black via-primary to-blue-950 text-white rounded-3xl p-8 shadow-blue-glow border border-blue-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-200">SmartPark Management</p>
            <h1 className="text-4xl font-bold mt-3">Welcome back, {username || 'Operator'}.</h1>
            <p className="mt-4 max-w-2xl text-slate-200 leading-7">
              Monitor parking operations, manage vehicles, track slot availability, and review payments from one polished dashboard.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/20">
            <BarChart3 size={36} className="text-blue-200" />
            <div>
              <p className="text-sm uppercase text-blue-200">Live Overview</p>
              <p className="text-2xl font-semibold">{stats.cars + stats.slots + stats.records + stats.payments} actions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {overviewCards.map(({ label, value, icon, color }) => (
          <div key={label} className="rounded-3xl border border-slate-700 bg-white/90 p-6 shadow-blue-glow backdrop-blur-sm">
            <div className={`inline-flex items-center justify-center rounded-2xl p-4 text-white ${color}`}>
              {icon}
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-500">{label}</p>
            <p className="mt-2 text-4xl font-bold text-rich-black">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white/95 p-6 shadow-blue-glow border border-slate-200">
          <h2 className="text-xl font-semibold text-primary mb-4">Key Actions</h2>
          <ul className="space-y-3 text-slate-600">
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-semibold text-slate-900">Register a new car</span>
              <p className="text-sm mt-1">Use the Cars section to quickly add a new vehicle and driver details.</p>
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-semibold text-slate-900">Allocate parking slots</span>
              <p className="text-sm mt-1">Assign available slots and keep occupancy information up to date.</p>
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-semibold text-slate-900">Record entry and exit</span>
              <p className="text-sm mt-1">Track parking sessions and generate invoices when vehicles exit.</p>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white/95 p-6 shadow-blue-glow border border-slate-200">
          <h2 className="text-xl font-semibold text-primary mb-4">Dashboard Insights</h2>
          <div className="space-y-4 text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Current occupancy rate</div>
              <p className="text-3xl font-bold text-rich-black">{stats.slots ? Math.round((stats.occupied / stats.slots) * 100) : 0}%</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Total records</div>
              <p className="text-3xl font-bold text-rich-black">{stats.records}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
