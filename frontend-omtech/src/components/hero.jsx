import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Zap, ShieldCheck } from "lucide-react";
import logo from "../assets/logo.png";
import image from "../assets/heroImage.png";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center pt-24 overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-yellow-50/50 rounded-bl-[100px] hidden lg:block" />
            <div className="absolute top-20 right-20 -z-10 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl animate-pulse" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Logo + Name */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                            <div className="flex items-center gap-3">
                                <img
                                    src={logo}
                                    alt="Om Tech & Services"
                                    className="h-40 md:h-44 w-auto"
                                />
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold text-gray-900 leading-tight">
                                        Om Tech
                                    </span>
                                    <span className="text-xl font-bold text-yellow-600 leading-tight">
                                        & Services
                                    </span>
                                </div>
                            </div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-100 text-yellow-700 text-sm font-semibold self-start sm:self-auto">
                                <Zap className="w-4 h-4 text-yellow-500" />
                                Authorized Service Provider
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
                            Reliable{" "}
                            <span className="text-yellow-600">Electrical Solutions</span> for
                            Your Industries
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                            Om Tech & Services provides expert electrical installations,
                            repairs, and maintenance. Licensed electricians committed to
                            safety and quality work.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-yellow-500 text-white font-bold text-lg hover:bg-yellow-600 transition-all shadow-xl shadow-yellow-200 group"
                            >
                                Book a Service
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a
                                href="#services"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-gray-700 font-bold text-lg border border-gray-200 hover:border-yellow-600 hover:text-yellow-600 transition-all"
                            >
                                View Services
                                <ChevronRight className="ml-1 w-5 h-5" />
                            </a>
                        </div>

                        {/* Bottom Info */}
                        <div className="mt-10 flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2 text-green-600 font-semibold">
                                <ShieldCheck className="w-5 h-5" />
                                <span>Licensed & Insured</span>
                            </div>
                            <div className="w-px h-4 bg-gray-300" />
                            <p>Available 24/7 for Emergencies</p>
                        </div>
                    </motion.div>

                    {/* RIGHT IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-yellow-100 border-8 border-white">
                            <img
                                src={image}
                                alt="Electrician working"
                                className="w-full h-[420px] lg:h-[520px] object-cover"
                            />
                        </div>

                        {/* Floating Card 1 */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 flex items-center gap-4 animate-bounce">
                            <div className="p-3 bg-yellow-100 rounded-lg">
                                <Zap className="w-5 h-5 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">
                                    Quick Response
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    Under 60 Mins
                                </p>
                            </div>
                        </div>

                        {/* Floating Card 2 */}
                        <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 hidden sm:flex items-center gap-4 animate-bounce">
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">
                                    Work Guarantee
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    100% Satisfaction
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
