import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';

const Rootlayout = () => {
    const { pathname } = useLocation();
    const isAuthPage =
        pathname === '/login' ||
        pathname === '/signup' ||
        pathname.startsWith('/forgetpassword');

    return (
        <div className="min-h-screen flex flex-col overflow-x-clip">
            {!isAuthPage && <Navbar />}
            <main className="flex-1">
                <Outlet />
            </main>
            {!isAuthPage && <Footer />}
        </div>
    );
};

export default Rootlayout;