
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
    ];

    const handleHomeClick = () => {
        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">

            <div className="max-w-7.5xl mx-auto px-3 sm:px-4 lg:px-6">

                {/* Main Navbar */}
                <div className="flex justify-between items-center py-1">

                    {/* Clickable Logo + Company Name */}
                    <a
                        href="#home"
                        onClick={handleHomeClick}
                        aria-label="OM Tech & Services - Home"
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <img
                            src={logo}
                            alt="Om tech & services"
                            className="h-13 md:h-16 lg:h-20 w-auto object-contain"
                        />

                        <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
                            Om Tech <span className="text-yellow-600">& Services</span>
                        </span>
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-7">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-semibold text-gray-700 hover:text-yellow-600 transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}

                        {/* Contact Button */}
                        <a
                            href="#contact"
                            className="bg-gray-900 text-white px-5 py-2 rounded-full text-md font-semibold hover:bg-yellow-600 transition-all shadow-md hover:shadow-lg"
                        >
                            Contact
                        </a>

                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                            className="p-2 text-gray-700 hover:text-yellow-600 transition-colors"
                        >
                            {isOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
                    <div className="px-4 pt-3 pb-5 space-y-2">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-gray-50 rounded-lg"
                            >
                                {link.name}
                            </a>
                        ))}

                        <div className="pt-3">
                            <a
                                href="tel:+9779860699807"
                                onClick={() => setIsOpen(false)}
                                className="block w-full text-center bg-yellow-500 text-white px-5 py-3 rounded-lg text-base font-semibold"
                            >
                                Call: +977 9860699807
                            </a>
                        </div>

                    </div>
                </div>
            )}

        </nav>
    );
};

export default Navbar;
