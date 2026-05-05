import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart3, CalendarDays } from 'lucide-react';

const ReportsView = () => {
  const [dailyReport, setDailyReport] = useState([]);

  useEffect(() => {
    fetchDailyReport();
  }, []);

  const fetchDailyReport = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/payments/daily-report');
      setDailyReport(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const totalAmount = dailyReport.reduce((sum, p) => sum + (p.AmountPaid || 0), 0);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-blue-glow border border-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-primary">
            <CalendarDays size={28} />
            <div>
              <h2 className="text-2xl font-bold">Daily Payment Report</h2>
              <p className="text-dark-gray">Review today’s collection and parking session summary.</p>
            </div>
          </div>
          <div className="rounded-3xl bg-blue-950/10 px-5 py-4 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Today</p>
            <p className="text-3xl font-bold text-primary">{totalAmount} Rwf</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-4 shadow-blue-glow">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <thead>
            <tr className="bg-primary text-white">
              <th className="p-4 border">Plate Number</th>
              <th className="p-4 border">Entry Time</th>
              <th className="p-4 border">Exit Time</th>
              <th className="p-4 border">Duration</th>
              <th className="p-4 border">Amount Paid</th>
            </tr>
          </thead>
          <tbody>
            {dailyReport.map((p, index) => (
              <tr key={index} className="border-b hover:bg-slate-50">
                <td className="p-4 border">{p.RecordID?.PlateNumber?.PlateNumber}</td>
                <td className="p-4 border">{new Date(p.RecordID?.EntryTime).toLocaleString()}</td>
                <td className="p-4 border">{new Date(p.RecordID?.ExitTime).toLocaleString()}</td>
                <td className="p-4 border">{p.RecordID?.Duration ? p.RecordID.Duration + 'hrs' : '-'}</td>
                <td className="p-4 border font-semibold text-emerald-600">{p.AmountPaid} RWf</td>
              </tr>
            ))}
            {dailyReport.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-slate-500">
                  No payments collected today.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsView;
