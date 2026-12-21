import React, { useContext, useState } from 'react';
import { FileText, ShoppingCart, LogOut, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router';
import { MdDashboard } from "react-icons/md";
import { signOut } from 'firebase/auth';
import auth from '../../firebase/firebase.config';
import { AuthContext } from '../../Provider/AuthProvider';
import logo from '../../assets/logo.png';

const Aside = ({ mobileOpen = false, onCloseMobile }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    signOut(auth);
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
      isActive
        ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-none'
        : 'text-base-content/85 hover:bg-base-200 hover:text-primary'
    } ${isCollapsed ? 'md:justify-center' : ''}`;

  return (
    <aside
      className={`fixed md:sticky top-0 left-0 h-screen ${
        isCollapsed ? 'md:w-20' : 'md:w-60'
      } w-64 bg-base-100 border-r border-base-content/10 flex flex-col shadow-sm transition-all duration-300 z-50 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      {/* Desktop Collapse Toggle - sits cleanly on right border seam */}
      <button
        type="button"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="hidden md:flex items-center justify-center absolute -right-3 top-6 w-6 h-6 bg-base-100 border border-base-content/15 rounded-full shadow-sm hover:border-primary hover:text-primary text-base-content/60 transition-all duration-200 z-20 cursor-pointer"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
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
      <div className="px-4 py-4 border-b border-base-content/10 shrink-0">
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
      <nav className="flex-1 flex flex-col gap-1.5 px-3 py-4 overflow-y-auto">
        <NavLink to="/dashboard" end onClick={onCloseMobile} className={linkClass} title="Dashboard">
          <MdDashboard className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-semibold text-[13px]">Dashboard</span>}
        </NavLink>

        <NavLink to="/dashboard/AddListing" onClick={onCloseMobile} className={linkClass} title="Add Listing">
          <Plus className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-semibold text-[13px]">Add Listing</span>}
        </NavLink>

        <NavLink to="/dashboard/MyListing" onClick={onCloseMobile} className={linkClass} title="My Listings">
          <FileText className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-semibold text-[13px]">My Listings</span>}
        </NavLink>

        <NavLink to="/dashboard/MyOrders" onClick={onCloseMobile} className={linkClass} title="My Orders">
          <ShoppingCart className='w-5 h-5 shrink-0' />
          {(!isCollapsed || mobileOpen) && <span className="font-semibold text-[13px]">My Orders</span>}
        </NavLink>
      </nav>

      {/* Footer: Mini User Info + Logout */}
      <div className="mt-auto p-3 border-t border-base-content/10 shrink-0 space-y-2.5">
        {user && (
          <Link
            to="/profile"
            onClick={onCloseMobile}
            className={`flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-base-200 transition-colors ${isCollapsed ? 'md:justify-center' : ''}`}
            title={user?.displayName || user?.email}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-primary/30 shrink-0">
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user?.displayName || 'User'} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-linear-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center text-xs font-bold">
                  {(user?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            {(!isCollapsed || mobileOpen) && (
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-base-content truncate">{user?.displayName || 'User'}</p>
                <p className="text-[11px] text-base-content/55 truncate">{user?.email}</p>
              </div>
            )}
          </Link>
        )}

        <button
          onClick={handleLogout}
          title="Logout"
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-base-content/85 hover:bg-error/10 hover:text-error border border-base-content/10 hover:border-error/30 transition-all duration-200 cursor-pointer ${isCollapsed ? 'md:justify-center' : ''}`}
        >
          <LogOut size={18} className="shrink-0" />
          {(!isCollapsed || mobileOpen) && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Aside;