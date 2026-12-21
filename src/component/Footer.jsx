import React from 'react';
import { Link } from 'react-router';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import logo from '../assets/logo.png';

const Footer = () => {
    const socialBtnClass =
        "w-9 h-9 rounded-xl bg-base-100 border border-base-content/10 text-base-content/80 flex items-center justify-center shadow-sm hover:bg-linear-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white hover:border-transparent hover:-translate-y-0.5 transition-all duration-200";

    const navLinkClass =
        "text-base-content/75 text-sm hover:text-blue-600 hover:translate-x-1 transition-all duration-200 inline-block";

    return (
        <footer className="relative w-full bg-base-200/90 border-t border-base-content/10 rounded-t-3xl shadow-[0_-4px_24px_-10px_rgba(37,99,235,0.08)] overflow-hidden mt-4">
            {/* Subtle Decorative Glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-600/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-cyan-600/5 blur-3xl" />

            <div className="page-container relative z-10 pt-8 pb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-base-content pb-6">
                    {/* Brand Section */}
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2 mb-3 group">
                            <img src={logo} alt="PawMart Logo" className="w-9 h-9 group-hover:scale-105 transition-transform" />
                            <span className="font-extrabold text-xl bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                PawMart
                            </span>
                        </Link>
                        <p className="max-w-xs text-sm text-base-content/75 leading-relaxed mb-4">
                            Connecting pet owners, adopters, and pet lovers with trusted adoption and care products.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-2">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={socialBtnClass} aria-label="Facebook">
                                <FaFacebook className="w-4 h-4" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={socialBtnClass} aria-label="Twitter">
                                <FaTwitter className="w-4 h-4" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={socialBtnClass} aria-label="Instagram">
                                <FaInstagram className="w-4 h-4" />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={socialBtnClass} aria-label="LinkedIn">
                                <FaLinkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h6 className="text-base-content text-sm font-bold uppercase tracking-wider mb-3">Quick Links</h6>
                        <ul className="space-y-1.5">
                            <li><Link to="/" className={navLinkClass}>Home</Link></li>
                            <li><Link to="/PetsAndSupplies" className={navLinkClass}>Pets &amp; Supplies</Link></li>
                            <li><Link to="/petheros" className={navLinkClass}>Pet Heroes</Link></li>
                            <li><Link to="/bd-org" className={navLinkClass}>Animal Welfare</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h6 className="text-base-content text-sm font-bold uppercase tracking-wider mb-3">Resources</h6>
                        <ul className="space-y-1.5">
                            <li><Link to="/whyadopt" className={navLinkClass}>Why Adopt</Link></li>
                            <li><Link to="/tips" className={navLinkClass}>Pet Care Tips</Link></li>
                            <li><Link to="/faq" className={navLinkClass}>FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h6 className="text-base-content text-sm font-bold uppercase tracking-wider mb-3">Contact Us</h6>
                        <div className="space-y-2">
                            <a
                                href="mailto:info@pawmart.com"
                                className="flex items-center gap-2.5 text-base-content/80 text-sm hover:text-blue-600 transition-colors duration-200"
                            >
                                <span className="w-7 h-7 rounded-lg bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-blue-600 flex items-center justify-center shrink-0">
                                    <MdEmail className="w-4 h-4" />
                                </span>
                                <span>info@pawmart.com</span>
                            </a>
                            <a
                                href="tel:+8801234567890"
                                className="flex items-center gap-2.5 text-base-content/80 text-sm hover:text-blue-600 transition-colors duration-200"
                            >
                                <span className="w-7 h-7 rounded-lg bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-blue-600 flex items-center justify-center shrink-0">
                                    <MdPhone className="w-4 h-4" />
                                </span>
                                <span>+880 1234-567890</span>
                            </a>
                            <div className="flex items-center gap-2.5 text-base-content/80 text-sm">
                                <span className="w-7 h-7 rounded-lg bg-linear-to-r from-blue-600/10 to-cyan-600/10 text-blue-600 flex items-center justify-center shrink-0">
                                    <MdLocationOn className="w-4 h-4" />
                                </span>
                                <span>Sylhet, Bangladesh</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-base-content/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-base-content/65 text-xs sm:text-sm">
                    <p>&copy; {new Date().getFullYear()} PawMart - All Rights Reserved.</p>
                    <p>Built with care for pets &amp; adopters</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;