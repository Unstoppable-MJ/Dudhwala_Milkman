import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_revenue: 0,
    total_orders: 0,
    total_customers: 0,
    total_subscriptions: 0,
    monthly_stats: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/order/admin/analytics/');
        setStats(res.data);
      } catch (err) {
        console.error("Dashboard stats fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: 'Total Revenue', value: `₹${stats.total_revenue}`, icon: '💰', color: '#FF8F8F', growth: '12%' },
    { title: 'Total Orders', value: stats.total_orders, icon: '📦', color: '#C2E2FA', growth: '8%' },
    { title: 'Total Customers', value: stats.total_customers, icon: '👥', color: '#B7A3E3', growth: '5%' },
    { title: 'Active Subs', value: stats.total_subscriptions, icon: '🔁', color: '#FFF1CB', growth: '15%' },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-[#2A2A2A] tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-500/80 font-medium text-lg">Welcome back, admin. Here's your business at a glance.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="glass" className="py-2.5 px-6 shadow-sm border-black/5 text-slate-600 bg-white font-black text-xs uppercase tracking-wider">
            ⚡ Live Analytics
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {statCards.map((card, i) => (
          <Card key={i} className="p-8 border-black/[0.03] shadow-[0_10px_25px_rgba(0,0,0,0.05)] rounded-[16px] group transition-all duration-300 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)]">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-[12px] font-black text-slate-400 uppercase tracking-[0.15em]">{card.title}</p>
                <h3 className="text-4xl font-black text-[#2A2A2A]">{loading ? '...' : card.value}</h3>
              </div>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner border border-black/5"
                style={{ backgroundColor: card.color, opacity: 0.9 }}
              >
                {card.icon}
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <span className="text-[13px] font-black bg-emerald-100 text-[#2ecc71] px-2 py-1 rounded-lg">↑ {card.growth}</span>
              <span className="text-slate-400 font-bold tracking-tight text-[11px]">vs last month</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-10">
        <Card className="p-10 border-black/[0.03] shadow-[0_10px_25px_rgba(0,0,0,0.05)] rounded-[20px]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-[#2A2A2A]">Revenue Growth</h3>
            <select className="bg-slate-50 border border-black/5 rounded-xl text-[11px] font-black p-2.5 outline-none uppercase tracking-widest text-slate-500">
              <option>Monthly View</option>
              <option>Daily View</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthly_stats.length > 0 ? stats.monthly_stats : [{ month: 'Jan', revenue: 0 }]}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF8F8F" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#FF8F8F" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(0,0,0,0.08)" />
                <XAxis dataKey="created_at__month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 700 }} dx={-10} />
                <Tooltip
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#FF8F8F" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-10 border-black/[0.03] shadow-[0_10px_25px_rgba(0,0,0,0.05)] rounded-[20px]">
          <h3 className="text-2xl font-black text-[#2A2A2A] mb-8">Order Distribution</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthly_stats.length > 0 ? stats.monthly_stats : [{ month: 'Jan', revenue: 0 }]}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(0,0,0,0.08)" />
                <XAxis dataKey="created_at__month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 700 }} dx={-10} />
                <Tooltip
                  cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', fontWeight: 'bold' }}
                />
                <Bar dataKey="revenue" fill="#C2E2FA" radius={[12, 12, 0, 0]} barSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;