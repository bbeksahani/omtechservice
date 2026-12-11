
import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import image from "../assets/aboutImage.png";
import { CheckCircle2 } from "lucide-react";

// Animated Counter Component
const Counter = ({ value, suffix = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, value, {
                duration: 2,
                ease: "easeOut",
            });

            return () => controls.stop();
        }
    }, [isInView, value, count]);

    return (
        <span ref={ref}>
            <motion.span>{rounded}</motion.span>
            {suffix}
        </span>
    );
};

const About = () => {
    const stats = [
        { label: "Happy Customers", value: 1000, suffix: "+" },
        { label: "Projects Completed", value: 3000, suffix: "+" },
        { label: "Emergency Services", value: 24, suffix: "/7" },
        { label: "Years Experience", value: 10, suffix: "+" },
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* About Us Heading */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
                    >
                        About Us
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-lg text-gray-600"
                    >
                        Our technicians aren't just experts, they are problem-solvers who treat your property with the same respect they would their own.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* LEFT IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={image}
                                alt="Electrician working"
                                className="w-full h-[420px] lg:h-[520px] object-cover"
                            />
                        </div>

                        {/* Experience badge */}
                        <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-white px-8 py-6 rounded-2xl shadow-xl hidden md:block">
                            <p className="text-4xl font-bold">10+</p>
                            <p className="text-sm uppercase tracking-wider">
                                Years Experience
                            </p>
                        </div>
                    </motion.div>

                    {/* RIGHT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            Professional & Trusted Electrical Services
                        </h3>

                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Om Tech & Services provides safe and reliable electrical work for
                            industries. We focus on customer safety, proper
                            wiring and long-lasting solutions. Our electricians are trained,
                            experienced and ready to solve any electrical problem quickly.
                        </p>

                        {/* Bullet Points */}
                        <div className="space-y-4 mb-10">
                            {[
                                "Experienced and trained electrician",
                                "Affordable and transparent pricing",
                                "24/7 emergency service available",
                                "Proper safety and earthing system",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="bg-yellow-100 p-1 rounded-full">
                                        <CheckCircle2 className="w-5 h-5 text-yellow-600" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Animated Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-200">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-bold text-gray-900">
                                        <Counter
                                            value={stat.value}
                                            suffix={stat.suffix}
                                        />
                                    </p>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
