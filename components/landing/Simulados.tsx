"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, ListChecks, CheckCircle2, Trophy, BarChart3, Clock } from "lucide-react";

export default function Simulados() {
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
              Simulados
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
              Treine como se fosse a <span className="italic gradient-text">prova de verdade</span>
            </h2>
            <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
              Banco de milhares de questões reais, simulados personalizáveis e correção
              automática com análise de erros. Chegue no dia da prova confiante.
            </p>

            <div className="space-y-3 mt-8">
              {[
                { icon: ListChecks, title: "Banco de Questões", desc: "Milhares de questões por banca, assunto, ano e dificuldade." },
                { icon: ClipboardCheck, title: "Simulados personalizáveis", desc: "Monte provas por tempo, número de questões e matérias." },
                { icon: CheckCircle2, title: "Correção automática", desc: "Gabaritos comentados com explicação detalhada de cada erro." },
                { icon: BarChart3, title: "Estatísticas avançadas", desc: "Acompanhe evolução por matéria, banca e tipo de questão." },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-5 h-5 text-[#cc785c]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-[#141413]">{item.title}</h3>
                      <p className="text-sm text-[#6c6a64] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
            style={{ perspective: "1200px" }}
          >
            <div
              className="bg-white rounded-2xl p-6 shadow-2xl border border-[#e6dfd8]"
              style={{ transform: "rotateY(-3deg) rotateX(2deg)" }}
            >
              {/* Simulado header */}
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#ebe6df]">
                <div>
                  <p className="text-xs text-[#8e8b82]">Simulado · TJ-SP 2026</p>
                  <h3 className="font-display text-xl text-[#141413]">Questão 14 de 60</h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#cc785c]/10 rounded-lg">
                  <Clock className="w-3.5 h-3.5 text-[#cc785c]" />
                  <span className="text-xs font-medium text-[#cc785c]">47:23</span>
                </div>
              </div>

              {/* Question */}
              <p className="text-sm text-[#141413] leading-relaxed mb-4">
                Sobre o princípio da separação dos poderes, é correto afirmar que:
              </p>

              {/* Options */}
              <div className="space-y-2.5 mb-5">
                {[
                  { letter: "A", text: "cada poder exerce função típica e atípica, sem hierarquia entre si.", correct: true },
                  { letter: "B", text: "o Poder Judiciário pode legislar sobre matérias de sua competência.", correct: false },
                  { letter: "C", text: "o Poder Executivo tem primazia sobre os demais nas matérias orçamentárias.", correct: false },
                  { letter: "D", text: "a separação é absoluta e impede qualquer interferência entre os poderes.", correct: false },
                ].map((opt, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-all ${
                      opt.correct
                        ? "border-[#5db872] bg-[#5db872]/8"
                        : "border-[#ebe6df] hover:border-[#d4c8b4]"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${
                        opt.correct
                          ? "bg-[#5db872] text-white"
                          : "bg-[#f5f0e8] text-[#6c6a64]"
                      }`}
                    >
                      {opt.correct ? "✓" : opt.letter}
                    </span>
                    <span className="text-sm text-[#3d3d3a] leading-relaxed">{opt.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Result footer */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#ebe6df]">
                {[
                  { label: "Acertos", value: "48", color: "#5db872" },
                  { label: "Erros", value: "12", color: "#c64545" },
                  { label: "Nota estimada", value: "80.0", color: "#cc785c" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-[10px] text-[#8e8b82] uppercase tracking-wide">{s.label}</p>
                    <p className="font-display text-xl mt-0.5" style={{ color: s.color }}>
                      {s.value}
                    </p>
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
