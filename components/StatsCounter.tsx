"use client";

import { motion } from "framer-motion";
import { clinicConfig } from "@/lib/clinicConfig";

export function StatsCounter() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {clinicConfig.stats.map((stat, index) => (
        <motion.div
          className="rounded-[8px] border border-[#d9e6ef] bg-white p-6 text-center shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          key={stat.label}
        >
          <p className="text-3xl font-bold text-[#087c8f] md:text-4xl">{stat.value}</p>
          <p className="mt-2 text-sm font-semibold text-[#5d7088]">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
