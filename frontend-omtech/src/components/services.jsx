import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Lightbulb,
  Wrench,
  ShieldAlert,
  Factory,
  Building2,
  Settings,
  HardHat,
} from "lucide-react";

const services = [
  {
    title: "Industrial Wiring",
    description:
      "Complete industry wiring services, from new construction to upgrades and full industry renovations.",
    icon: Factory,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Commercial Services",
    description:
      "Industrial electrical services including machine wiring, motor connection, panel installation, troubleshooting, maintenance, and safety earthing.",
    icon: Building2,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Reduce Electricity Bills",
    description:
      "We improve industrial power systems using load balancing and power factor correction to reduce energy loss, avoid penalties, and lower electricity bills.",
    icon: Lightbulb,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Emergency Repairs",
    description:
      "24/7 emergency repair for short circuit, power failure, sparking switches and burning smell.",
    icon: ShieldAlert,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "PLC & Automation",
    description:
      "We provide PLC programming and automation solutions to control electrical equipment automatically, safely, and efficiently.",
    icon: Settings,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Panel Upgrades",
    description:
      "Main board, MCB, DB box and meter panel upgrade for safety and load capacity alone panel fabrications.",
    icon: Zap,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Electrical Safety Check",
    description:
      "Full industry inspection to find leakage current, earthing problem and loose wiring.",
    icon: HardHat,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "General Maintenance",
    description:
      "Fan, switch, socket, geyser, inverter and all electrical maintenance services.",
    icon: Wrench,
    color: "bg-indigo-100 text-indigo-600",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Our Electrical Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            Safe, reliable and affordable electrical solutions for industries, shops and offices.
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-7 rounded-2xl border border-gray-100 hover:border-yellow-300 hover:shadow-xl hover:shadow-yellow-100 transition-all group"
              >
                <div
                  className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
