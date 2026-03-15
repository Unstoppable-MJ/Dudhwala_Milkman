import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customer/');
      setCustomers(res.data);
    } catch (err) {
      console.error("Failed to fetch customers", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCustomers(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this customer? This will also remove their user account.")) {
      await api.delete(`/customer/${id}/`);
      fetchCustomers();
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-[#2A2A2A] tracking-tight">Customers</h1>
          <p className="text-slate-500/80 font-medium text-lg">Manage and view your verified delivery members.</p>
        </div>
        <Badge variant="glass" className="py-2.5 px-6 shadow-sm border-black/5 text-[#FF8F8F] bg-white font-black text-xs uppercase tracking-wider">
          Total: {customers.length}
        </Badge>
      </div>

      <Card className="overflow-hidden border-black/[0.03] shadow-[0_10px_25px_rgba(0,0,0,0.05)] rounded-[20px]">
        {loading ? (
          <div className="p-12 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-slate-50 animate-pulse rounded-xl"></div>
            ))}
          </div>
        ) : customers.length === 0 ? (
          <div className="p-20 text-center space-y-4">
            <span className="text-6xl block">👥</span>
            <h3 className="text-2xl font-black text-slate-800">No customers found</h3>
            <p className="text-slate-500 font-medium">It looks like there are no customers yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-black/[0.03]">
                  <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Customer</th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact</th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Location</th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Joined Date</th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.02]">
                {customers.map((c) => (
                  <tr key={c.id} className="group hover:bg-[#FFF1CB]/30 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#C2E2FA] text-[#2A2A2A] rounded-xl flex items-center justify-center font-black shadow-sm">
                          {(c.username || 'U')[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-[#2A2A2A]">{c.username}</p>
                          <p className="text-xs text-slate-400 font-medium">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-slate-600">{c.phone}</p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-medium text-slate-500 max-w-[200px] truncate">{c.address || 'Not specified'}</p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-slate-500">
                        {c.created_at ? new Date(c.created_at).toLocaleDateString() : '---'}
                      </p>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/admin/customers/${c.id}`} className="p-2 text-slate-400 hover:text-[#B7A3E3] transition-colors">
                          👁️
                        </Link>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="p-2 text-slate-400 hover:text-[#FF8F8F] transition-colors"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Customers;
