import React, { useState } from 'react';
import { FileText, ShoppingCart, LogOut, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router';
import { MdDashboard } from "react-icons/md";
import { signOut } from 'firebase/auth';
import auth from '../../firebase/firebase.config';
import logo from '../../assets/logo.png';

const Aside = ({ mobileOpen = false, onCloseMobile }) => {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    signOut(auth);
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-sm'
        : 'text-base-content hover:bg-base-200 hover:text-primary'
    } ${isCollapsed ? 'md:justify-center' : ''}`;

  return (
    <aside
      className={`fixed md:sticky top-0 left-0 h-screen ${
        isCollapsed ? 'md:w-20' : 'md:w-56'
      } w-64 bg-linear-to-b from-base-100 to-base-200 border-r border-base-content/10 flex flex-col shadow-lg transition-all duration-300 z-50 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      {/* Desktop Collapse Toggle */}
      <button
        type="button"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={`hidden md:block absolute top-4 ${isCollapsed ? 'left-1/2 -translate-x-1/2' : 'right-4'} bg-base-100 border border-base-content/10 rounded-full p-1.5 shadow-md hover:bg-base-200 transition-all duration-200 z-20`}
      >
        {isCollapsed ? <ChevronRight size={16} className="text-base-content/60" /> : <ChevronLeft size={16} className="text-base-content/60" />}
      </button>

      {/* Mobile Close Button */}
      <button
        type="button"
        onClick={onCloseMobile}
        aria-label="Close sidebar"
        className="md:hidden absolute top-4 right-4 btn btn-ghost btn-xs btn-square"
      >
        <X size={18} />
      </button>

      {/* Header - Brand Logo & Name (links to Home) */}
      <div className="px-4 py-4 border-b border-base-content/10 bg-base-100 shrink-0">
        <Link
          to="/"
          onClick={onCloseMobile}
          title="Back to PawMart Home"
          className={`flex items-center gap-2.5 group ${isCollapsed ? 'md:justify-center' : ''}`}
        >
          <img
            src={logo}
            alt="PawMart Logo"
            className="w-8 h-8 shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          {(!isCollapsed || mobileOpen) && (
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-lg font-extrabold tracking-tight bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                PawMart
              </span>
              <span className="text-[11px] font-medium text-base-content/60 tracking-wider uppercase">
                Dashboard
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 px-3 py-4 overflow-y-auto">
        <NavLink to="/dashboard" end onClick={onCloseMobile} className={linkClass}>
          <MdDashboard className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-medium text-[13px]">Dashboard</span>}
        </NavLink>

        <NavLink to="/dashboard/AddListing" onClick={onCloseMobile} className={linkClass}>
          <Plus className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-medium text-[13px]">Add Listing</span>}
        </NavLink>

        <NavLink to="/dashboard/MyListing" onClick={onCloseMobile} className={linkClass}>
          <FileText className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-medium text-[13px]">My Listings</span>}
        </NavLink>

        <NavLink to="/dashboard/MyOrders" onClick={onCloseMobile} className={linkClass}>
          <ShoppingCart className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-medium text-[13px]">My Orders</span>}
        </NavLink>
      </nav>

      {/* Footer / Logout */}
      <div className="mt-auto p-3 border-t border-base-content/10 bg-base-100 shrink-0">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-base-content hover:bg-error/10 hover:text-error border border-base-content/10 hover:border-error/30 transition-all duration-200 ${isCollapsed ? 'md:justify-center' : ''}`}
        >
          <LogOut size={18} className="shrink-0" />
          {(!isCollapsed || mobileOpen) && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Aside;