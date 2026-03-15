import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { authService } from '../services/api';
import Button from '../components/Button';

const AdminLayout = () => {
    const location = useLocation();

    return (
        <div className="flex min-h-screen bg-[#FFF1CB]">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-black/5 sticky top-0 z-30 px-8 flex items-center justify-between shadow-sm">
                    <h2 className="text-xl font-bold text-[#2A2A2A]">
                        {location.pathname === '/admin' ? 'Dashboard Overview' : 'Management'}
                    </h2>

                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-[#2A2A2A]">Admin Panel</span>
                        <Button variant="ghost" size="sm" onClick={authService.logout} className="text-[#FD7979] hover:bg-[#FF8F8F]/10 font-bold">
                            Logout
                        </Button>
                    </div>
                </header>

                <main className="p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
