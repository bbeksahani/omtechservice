import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";
import image from "../assets/footerLogo.png";

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-950 text-gray-400 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* TOP GRID */}
                <div className="grid md:grid-cols-4 gap-12 mb-16">

                    {/* LOGO + ABOUT */}
                    <div>
                        <div className="mb-6">
                            <img
                                src={image}
                                alt="Om Tech & Services"
                                className="h-25 w-auto items-center"
                            />
                        </div>

                        <p className="text-sm leading-relaxed mb-6">
                            Professional electrical solutions for home and business. Your
                            safety is our top priority. Licensed, insured and reliable
                            electrician service.
                        </p>

                        {/* SOCIAL ICONS */}
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-yellow-500 hover:text-white transition-all"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* EXPERTISE */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Expertise</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#services" className="hover:text-yellow-400">Safety Standards</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">Residential Work</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">Commercial Work</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">Emergency Services</a></li>
                        </ul>
                    </div>

                    {/* SERVICES */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Popular Services</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#services" className="hover:text-yellow-400">Panel Upgrades</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">PLC & Automation</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">Smart Home Setup</a></li>
                            <li><a href="#services" className="hover:text-yellow-400">Electricity Bill Reduce</a></li>
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <a href="tel:+9779860699807" className="hover:text-yellow-400">
                                    +977 9860699807
                                </a>
                            </li>
                            <li>
                                <a href="tel:+9779841394939" className="hover:text-yellow-400">
                                    +977 9841394939
                                </a>
                            </li>
                            <li>
                                <a href="mailto:bishalsahani103@gmail.com" className="hover:text-yellow-400">
                                    omtech.service25@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="hover:text-yellow-400">
                                    Get a Quote
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm">
                        © {currentYear} Om Tech & Services. All rights reserved.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-sm font-medium text-white hover:text-yellow-400 transition-colors group"
                    >
                        Back to top
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-500 transition-all">
                            <ArrowUp className="w-4 h-4" />
                        </div>
                    </button>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
