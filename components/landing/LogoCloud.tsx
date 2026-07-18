"use client";

import { motion } from "framer-motion";
import { GraduationCap, Building2, Landmark, ShieldCheck, Plane, Award } from "lucide-react";

const institutions = [
  { name: "USP", icon: GraduationCap },
  { name: "Unicamp", icon: Building2 },
  { name: "ITA", icon: Landmark },
  { name: "Polícia Federal", icon: ShieldCheck },
  { name: "Força Aérea", icon: Plane },
  { name: "OAB", icon: Award },
];

export default function LogoCloud() {
  return (
    <section className="py-16 bg-[#faf9f5] border-y border-[#e6dfd8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-xs font-medium text-[#8e8b82] uppercase tracking-[0.2em] mb-10"
        >
          Estudantes de instituições de excelência confiam na StudyFlow
        </motion.p>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {institutions.map((inst, i) => {
            const Icon = inst.icon;
            return (
              <motion.div
                key={inst.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <Icon className="w-7 h-7 text-[#6c6a64]" strokeWidth={1.5} />
                <span className="font-display text-base text-[#3d3d3a]">{inst.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
