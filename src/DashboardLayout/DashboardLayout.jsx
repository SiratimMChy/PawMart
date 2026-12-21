import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import Aside from '../component/Aside/Aside';
import logo from '../assets/logo.png';

const DashboardLayout = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-theme", savedTheme);
    }, []);

    return (
        <div className="min-h-screen bg-base-200 flex flex-col md:flex-row">
            {/* Mobile Top Bar */}
            <div className="md:hidden flex items-center justify-between px-4 py-3 bg-base-100 border-b border-base-content/10 sticky top-0 z-30">
                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open dashboard menu"
                    className="btn btn-ghost btn-sm btn-square"
                >
                    <Menu className="w-5 h-5" />
                </button>
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="PawMart Logo" className="w-7 h-7" />
                    <div className="flex flex-col leading-none">
                        <span className="text-sm font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            PawMart
                        </span>
                        <span className="text-[10px] font-medium text-base-content/60 uppercase tracking-wider">
                            Dashboard
                        </span>
                    </div>
                </Link>
                <div className="w-8" />
            </div>

            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Aside mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

            {/* Main Content */}
            <div className='flex-1 p-4 sm:p-6 overflow-x-hidden'>
                <Outlet />
            </div>
        </div>
    );
};

export default DashboardLayout;