"use client";

import { motion } from "framer-motion";
import { CalendarDays, ListTodo, Repeat, Target, Clock, ChevronRight } from "lucide-react";

const plans = [
  {
    icon: Clock,
    title: "Planejamento Diário",
    desc: "Distribua conteúdos, revisões e simulados em blocos de tempo otimizados para cada dia.",
    items: ["Blocos de Pomodoro", "Prioridades automáticas", "Revisões agendadas"],
  },
  {
    icon: CalendarDays,
    title: "Planejamento Semanal",
    desc: "Visualize sua semana inteira e equilibre carga entre disciplinas e objetivos.",
    items: ["Visão de 7 dias", "Equilíbrio de matérias", "Metas semanais"],
  },
  {
    icon: Target,
    title: "Planejamento Mensal",
    desc: "Tenha clareza do caminho até sua prova com macro planejamento por objetivos.",
    items: ["Metas mensais e anuais", "Marcos e simulados", "Ajustes pela IA"],
  },
];

export default function StudyPlanner() {
  return (
    <section className="section-padding bg-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
              Organização inteligente
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
              Planeje do dia ao ano com <span className="italic gradient-text">clareza total</span>
            </h2>
            <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
              Cronogramas, agendas e calendários em uma visão unificada. Da próxima revisão
              ao dia da prova — tudo organizado, nada esquecido.
            </p>

            <div className="space-y-4 mt-8">
              {plans.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <Icon className="w-5 h-5 text-[#cc785c]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-[#141413]">{p.title}</h3>
                      <p className="text-sm text-[#6c6a64] mt-0.5 leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: calendar mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
            style={{ perspective: "1200px" }}
          >
            <div
              className="bg-white rounded-2xl p-5 shadow-2xl border border-[#e6dfd8]"
              style={{ transform: "rotateY(-3deg) rotateX(2deg)" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-[#8e8b82]">Julho 2026</p>
                  <h3 className="font-display text-2xl text-[#141413]">Cronograma semanal</h3>
                </div>
                <div className="flex gap-1.5">
                  {["Hoje", "Semana", "Mês"].map((tab, i) => (
                    <span
                      key={i}
                      className={`text-[10px] px-2.5 py-1 rounded-md ${
                        i === 1 ? "bg-[#cc785c] text-white" : "bg-[#f5f0e8] text-[#6c6a64]"
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
              </div>

              {/* Week grid */}
              <div className="grid grid-cols-7 gap-1.5">
                {["S", "T", "Q", "Q", "S", "S", "D"].map((day, i) => (
                  <div key={i} className="text-center">
                    <span className="text-[10px] text-[#8e8b82]">{day}</span>
                  </div>
                ))}
                {Array.from({ length: 7 }).map((_, i) => {
                  const isToday = i === 2;
                  const blocks = [
                    [
                      { subj: "Direito", color: "#cc785c", h: 22 },
                      { subj: "Port.", color: "#5db8a6", h: 18 },
                    ],
                    [{ subj: "Mat.", color: "#e8a55a", h: 28 }],
                    [
                      { subj: "Revisão", color: "#cc785c", h: 16 },
                      { subj: "Questões", color: "#5db8a6", h: 24 },
                    ],
                    [{ subj: "Simulado", color: "#e8a55a", h: 32 }],
                    [
                      { subj: "História", color: "#cc785c", h: 20 },
                      { subj: "Geo.", color: "#5db8a6", h: 14 },
                    ],
                    [{ subj: "Repouso", color: "#8e8b82", h: 12 }],
                    [{ subj: "Planejar", color: "#cc785c", h: 18 }],
                  ];
                  return (
                    <div
                      key={i}
                      className={`min-h-[110px] rounded-lg p-1.5 flex flex-col gap-1 ${
                        isToday ? "bg-[#cc785c]/8 ring-1 ring-[#cc785c]/30" : "bg-[#faf9f5]"
                      }`}
                    >
                      <span
                        className={`text-[10px] text-center ${
                          isToday ? "text-[#cc785c] font-bold" : "text-[#8e8b82]"
                        }`}
                      >
                        {15 + i}
                      </span>
                      {blocks[i].map((b, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, scaleY: 0 }}
                          whileInView={{ opacity: 1, scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.05 + j * 0.05, duration: 0.4 }}
                          className="rounded text-[9px] text-white px-1 py-0.5 leading-tight"
                          style={{
                            backgroundColor: b.color,
                            height: `${b.h}px`,
                            transformOrigin: "bottom",
                          }}
                        >
                          {b.subj}
                        </motion.div>
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* Bottom stats */}
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#ebe6df]">
                {[
                  { label: "Carga semanal", value: "32h" },
                  { label: "Revisões", value: "14" },
                  { label: "Simulados", value: "1" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-[10px] text-[#8e8b82] uppercase tracking-wide">{s.label}</p>
                    <p className="font-display text-xl text-[#141413]">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
