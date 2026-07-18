"use client";

import { motion } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";

const before = [
  "Planilhas e papéis espalhados pela casa",
  "Revisões feitas quando você lembra",
  "Sem clareza do que estudar a cada dia",
  "Flashcards criados manualmente por horas",
  "Sem métricas — só achismo sobre evolução",
  "Motivação oscilando toda semana",
];

const after = [
  "Tudo centralizado em uma plataforma só",
  "Revisões espaçadas automáticas e otimizadas",
  "Cronograma inteligente diz o que estudar hoje",
  "Flashcards gerados por IA em segundos",
  "Dashboard com métricas e previsão de desempenho",
  "Sequência, níveis e conquistas mantêm o foco",
];

export default function Comparison() {
  return (
    <section className="section-padding bg-[#181715] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#cc785c]/8 blur-[150px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8a55a]">
            Comparativo
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#faf9f5] tracking-tight mt-3">
            Antes e depois da <span className="gradient-text-dark italic">StudyFlow</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/[0.03] border border-white/5 rounded-2xl p-7"
          >
            <h3 className="font-display text-2xl text-[#a09d96] mb-6">Sem a StudyFlow</h3>
            <ul className="space-y-4">
              {before.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-[#c64545]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-[#c64545]" />
                  </span>
                  <span className="text-sm text-[#a09d96] leading-relaxed">{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#cc785c]/15 to-[#e8a55a]/10 border border-[#cc785c]/30 rounded-2xl p-7 relative"
          >
            <div className="absolute top-5 right-5">
              <span className="text-[10px] uppercase tracking-wider text-[#e8a55a] font-semibold bg-[#e8a55a]/15 px-2 py-0.5 rounded">
                Recomendado
              </span>
            </div>
            <h3 className="font-display text-2xl text-[#faf9f5] mb-6">Com a StudyFlow</h3>
            <ul className="space-y-4">
              {after.map((a, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-[#5db872]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#5db872]" />
                  </span>
                  <span className="text-sm text-[#faf9f5] leading-relaxed">{a}</span>
                </motion.li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#e8a55a] hover:text-[#faf9f5] transition-colors group"
            >
              Começar agora
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
