"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Target, Flame, Award, BookOpen } from "lucide-react";

const metrics = [
  { icon: Clock, label: "Tempo total", value: "248h", trend: "+18%", color: "#cc785c" },
  { icon: Target, label: "Meta mensal", value: "82%", trend: "+12%", color: "#5db8a6" },
  { icon: Flame, label: "Sequência", value: "47 dias", trend: "Recorde", color: "#e8a55a" },
  { icon: Award, label: "Nível", value: "28", trend: "+3", color: "#cc785c" },
];

const subjects = [
  { name: "Direito Constit.", pct: 88, color: "#cc785c" },
  { name: "Português", pct: 72, color: "#5db8a6" },
  { name: "Matemática", pct: 64, color: "#e8a55a" },
  { name: "História", pct: 58, color: "#cc785c" },
  { name: "Geografia", pct: 51, color: "#5db8a6" },
];

export default function DashboardPreview() {
  return (
    <section className="section-padding bg-[#181715] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#cc785c]/8 rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8a55a]">
            Dashboard inteligente
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#faf9f5] tracking-tight mt-3">
            Métricas que guiam sua <span className="gradient-text-dark italic">evolução</span>
          </h2>
          <p className="text-[#a09d96] mt-4 text-lg leading-relaxed">
            Cada minuto estudado vira dado. Cada dado vira decisão. Visualize seu
            desempenho em tempo real e saiba exatamente onde focar.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="glass-dark rounded-2xl p-6 shadow-2xl"
          style={{ perspective: "1200px" }}
        >
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Metric cards */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {metrics.map((m, i) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white/5 rounded-xl p-4 border border-white/5"
                  >
                    <Icon className="w-4 h-4 mb-2" style={{ color: m.color }} />
                    <p className="text-[10px] text-[#a09d96] uppercase tracking-wide">{m.label}</p>
                    <div className="flex items-end gap-1.5 mt-1">
                      <span className="font-display text-2xl text-[#faf9f5]">{m.value}</span>
                      <span className="text-[10px] text-[#5db872] mb-1">{m.trend}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Line chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-8 bg-white/5 rounded-xl p-5 border border-white/5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-[#faf9f5]">Evolução mensal</p>
                  <p className="text-[10px] text-[#a09d96]">Tempo de estudo e taxa de acertos</p>
                </div>
                <TrendingUp className="w-4 h-4 text-[#5db872]" />
              </div>
              <svg viewBox="0 0 600 180" className="w-full h-32" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#cc785c" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#cc785c" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="dashGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5db8a6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#5db8a6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[30, 60, 90, 120, 150].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="white" strokeOpacity="0.05" />
                ))}
                {/* Time line */}
                <motion.path
                  d="M 0 140 C 80 110, 120 100, 200 80 S 360 50, 440 40 S 560 20, 600 15"
                  stroke="#cc785c"
                  strokeWidth="2.5"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 0 140 C 80 110, 120 100, 200 80 S 360 50, 440 40 S 560 20, 600 15 L 600 180 L 0 180 Z"
                  fill="url(#dashGrad)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
                {/* Accuracy line */}
                <motion.path
                  d="M 0 160 C 100 140, 160 130, 260 110 S 420 80, 520 70 S 600 55, 600 55"
                  stroke="#5db8a6"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                />
              </svg>
              <div className="flex gap-4 mt-3 text-[10px]">
                <span className="flex items-center gap-1.5 text-[#faf9f5]">
                  <span className="w-2 h-2 rounded-full bg-[#cc785c]" /> Tempo de estudo
                </span>
                <span className="flex items-center gap-1.5 text-[#faf9f5]">
                  <span className="w-2 h-2 rounded-full bg-[#5db8a6]" /> Taxa de acertos
                </span>
              </div>
            </motion.div>

            {/* Subject bars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-7 bg-white/5 rounded-xl p-5 border border-white/5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-[#faf9f5]">Domínio por disciplina</p>
                <BookOpen className="w-4 h-4 text-[#a09d96]" />
              </div>
              <div className="space-y-3">
                {subjects.map((s, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#faf9f5]">{s.name}</span>
                      <span className="text-[#a09d96]">{s.pct}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Calendar heatmap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:col-span-5 bg-white/5 rounded-xl p-5 border border-white/5"
            >
              <p className="text-sm font-semibold text-[#faf9f5] mb-3">Atividade (90 dias)</p>
              <div className="grid grid-cols-15 gap-1" style={{ gridTemplateColumns: "repeat(15, 1fr)" }}>
                {Array.from({ length: 75 }).map((_, i) => {
                  const intensity = Math.random();
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.005 }}
                      className="w-full aspect-square rounded-sm"
                      style={{
                        backgroundColor:
                          intensity > 0.8
                            ? "#cc785c"
                            : intensity > 0.5
                              ? "#cc785c80"
                              : intensity > 0.3
                                ? "#cc785c40"
                                : "rgba(255,255,255,0.04)",
                      }}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-end gap-1 mt-3 text-[9px] text-[#a09d96]">
                <span>Menos</span>
                <span className="w-2 h-2 rounded-sm bg-white/5" />
                <span className="w-2 h-2 rounded-sm bg-[#cc785c40]" />
                <span className="w-2 h-2 rounded-sm bg-[#cc785c80]" />
                <span className="w-2 h-2 rounded-sm bg-[#cc785c]" />
                <span>Mais</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
