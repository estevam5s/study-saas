"use client";

import { motion } from "framer-motion";
import { Repeat, Brain, TrendingUp } from "lucide-react";

const intervals = [
  { day: "Dia 1", label: "Estudo", color: "#cc785c", opacity: 1 },
  { day: "Dia 3", label: "1ª revisão", color: "#d18e74", opacity: 0.9 },
  { day: "Dia 7", label: "2ª revisão", color: "#d9a48a", opacity: 0.75 },
  { day: "Dia 16", label: "3ª revisão", color: "#e0b99e", opacity: 0.6 },
  { day: "Dia 35", label: "4ª revisão", color: "#e8ceac", opacity: 0.45 },
];

export default function SmartReview() {
  return (
    <section className="section-padding bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#e6dfd8]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-[#cc785c]" />
                  <span className="font-display text-xl text-[#141413]">Curva de memória</span>
                </div>
                <span className="text-xs text-[#8e8b82]">algoritmo SM-2</span>
              </div>

              {/* Memory curve visual */}
              <div className="relative h-56 mb-6">
                <svg viewBox="0 0 400 220" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#cc785c" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#cc785c" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Forgetting curve without review */}
                  <path
                    d="M 20 30 Q 60 150, 380 180"
                    stroke="#c64545"
                    strokeWidth="1.5"
                    fill="none"
                    strokeDasharray="4 4"
                    opacity="0.5"
                  />
                  {/* Retention with spaced review */}
                  <motion.path
                    d="M 20 30 L 90 100 L 90 60 L 160 110 L 160 75 L 230 120 L 230 90 L 300 130 L 300 105 L 380 140"
                    stroke="#cc785c"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M 20 30 L 90 100 L 90 60 L 160 110 L 160 75 L 230 120 L 230 90 L 300 130 L 300 105 L 380 140 L 380 200 L 20 200 Z"
                    fill="url(#curveFill)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                  {/* Review markers */}
                  {[90, 160, 230, 300].map((x, i) => (
                    <motion.circle
                      key={i}
                      cx={x}
                      cy={[60, 75, 90, 105][i]}
                      r="4"
                      fill="#cc785c"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.25, duration: 0.3 }}
                    />
                  ))}
                </svg>
              </div>

              {/* Interval chips */}
              <div className="flex flex-wrap gap-2">
                {intervals.map((iv, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-1.5 rounded-full px-3 py-1.5 border"
                    style={{
                      backgroundColor: `${iv.color}15`,
                      borderColor: `${iv.color}30`,
                    }}
                  >
                    <span className="text-xs font-medium text-[#141413]">{iv.day}</span>
                    <span className="text-[10px] text-[#6c6a64]">· {iv.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
              Revisão espaçada
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
              Esqueça no tempo certo, <span className="italic gradient-text">lembre para sempre</span>
            </h2>
            <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
              Baseada no algoritmo SM-2 — o mesmo usado por apps como Anki —, a StudyFlow
              agenda cada revisão no momento exato em que sua memória começa a falhar.
              Resultado: você retem até <strong className="text-[#141413]">5x mais</strong> conteúdo.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: Repeat, label: "Automática", desc: "Revisões agendadas sozinhas" },
                { icon: TrendingUp, label: "Inteligente", desc: "Foca no que você mais esquece" },
                { icon: Brain, label: "Com IA", desc: "Flashcards gerados automaticamente" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white rounded-xl p-4 border border-[#e6dfd8]"
                  >
                    <Icon className="w-5 h-5 text-[#cc785c] mb-2" strokeWidth={1.5} />
                    <p className="font-display text-base text-[#141413]">{item.label}</p>
                    <p className="text-xs text-[#6c6a64] mt-0.5">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
