import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Zap, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        setIsSubmitting(true);

        try {

            const response = await fetch("http://localhost:5000/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                toast.success("Service request sent! We will contact you shortly.");
                reset();
            } else {
                toast.error("Failed to send message");
            }

        } catch (error) {
            toast.error("Server not running");
        }

        setIsSubmitting(false);
    };


    return (
        <section id="contact" className="py-24 bg-gray-900 text-white relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-yellow-500 blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-yellow-600 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* ===== NEW CONTACT HEADING (LIKE ABOUT) ===== */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-white mb-4"
                    >
                        Contact Us
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-lg text-gray-400 max-w-2xl mx-auto"
                    >
                        Have an electrical issue or need installation service?
                        Our expert electricians are ready 24/7 to help you safely and quickly.
                    </motion.p>
                </div>
                {/* ===== END HEADING ===== */}


                <div className="grid lg:grid-cols-2 gap-16">

                    {/* LEFT CONTACT INFO */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >

                        <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                            Need an Electrician? <span className="text-yellow-400">Call Now</span>
                        </h3>

                        <p className="text-gray-400 text-lg mb-12 max-w-md">
                            We provide wiring, repair, installation, inverter connection and
                            maintenance service. Available 24/7 for emergency electrical problems.
                        </p>

                        <div className="space-y-8">

                            {/* PHONE */}
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Contact Number</p>
                                    {/* <a href="tel:+9779860699807" className="text-2xl font-bold hover:text-yellow-400">
                                        +977 9860699807
                                    </a> */}
                                    {/* <br /> */}
                                    <a href="tel:+9779841394939" className="text-2xl font-bold hover:text-yellow-400">
                                        +977 9841394939
                                        <br />
                                    </a>
                                    <a href="tel:+9779860699807" className="text-2xl font-bold hover:text-yellow-400">
                                        +977 9860699807
                                        <br />
                                    </a>
                                </div>
                            </div>

                            {/* EMAIL */}
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Email</p>
                                    <p className="text-xl font-bold">omtech.service25@gmail.com</p>
                                </div>
                            </div>

                            {/* LOCATION */}
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <MapPin className="w-6 h-6 text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Location</p>
                                    <p className="text-xl font-bold">
                                        Old-Sinamangal, Pepsi-Cola, Kathmandu, Nepal
                                    </p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                    {/* RIGHT FORM */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <Zap className="w-6 h-6 text-yellow-400" />
                            <h4 className="text-2xl font-bold">Request Service</h4>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                            {/* Name */}
                            <div>
                                <input
                                    {...register("fullName", { required: true })}
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-500"
                                />
                                {errors.fullName && <p className="text-xs text-red-400">Name required</p>}
                            </div>

                            {/* Phone */}
                            <div>
                                <input
                                    {...register("phone", { required: true })}
                                    type="tel"
                                    placeholder="Phone Number"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-500"
                                />
                                {errors.phone && <p className="text-xs text-red-400">Phone required</p>}
                            </div>

                            {/* Service */}
                            <div>
                                <select
                                    {...register("serviceType")}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-500"
                                >
                                    <option className="bg-gray-900">Industrial Wiring</option>
                                    <option className="bg-gray-900">Emergency Repair</option>
                                    <option className="bg-gray-900">PLC & Automation</option>
                                    <option className="bg-gray-900">Panel Fabrication</option>
                                    <option className="bg-gray-900">Maintenance</option>
                                </select>
                            </div>

                            {/* Description */}
                            <div>
                                <textarea
                                    {...register("description", { required: true })}
                                    rows={4}
                                    placeholder="Describe your problem..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-500 resize-none"
                                />
                                {errors.description && <p className="text-xs text-red-400">Description required</p>}
                            </div>

                            {/* Button */}
                            <button
                                disabled={isSubmitting}
                                type="submit"
                                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Request
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
