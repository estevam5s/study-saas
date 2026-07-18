"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const solutions = [
  {
    problem: "Desorganização",
    fix: "Cronograma inteligente com IA que adapta automaticamente sua rotina às metas e prazos.",
  },
  {
    problem: "Esquecimento",
    fix: "Revisão espaçada baseada no algoritmo SM-2 com flashcards gerados por IA a partir do seu material.",
  },
  {
    problem: "Material disperso",
    fix: "Tudo em um só lugar: disciplinas, matérias, assuntos, módulos e objetivos organizados hierarquicamente.",
  },
  {
    problem: "Falta de métricas",
    fix: "Dashboard com gráficos de evolução, tempo por matéria, taxa de acertos e previsão de desempenho.",
  },
  {
    problem: "Sobrecarga",
    fix: "IA resume conteúdos, cria mapas mentais, explica tópicos e gera questões automaticamente.",
  },
  {
    problem: "Desmotivação",
    fix: "Gamificação com níveis, medalhas, sequência de estudos, ranking e conquistas desbloqueáveis.",
  },
];

export default function Solution() {
  return (
    <section className="section-padding bg-[#181715] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 20%, rgba(204,120,92,0.15), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(93,184,166,0.08), transparent 60%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8a55a]">
            A solução
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#faf9f5] mt-3 tracking-tight">
            Um sistema completo que <span className="gradient-text-dark italic">faz tudo por você</span>
          </h2>
          <p className="text-[#a09d96] mt-4 text-lg leading-relaxed">
            Para cada problema, uma solução inteligente. Veja como a StudyFlow transforma
            sua rotina de estudos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-dark rounded-2xl p-6 flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#cc785c]/20 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-[#cc785c]" />
              </div>
              <div>
                <p className="text-xs text-[#a09d96] uppercase tracking-wide mb-1">
                  {s.problem}
                </p>
                <p className="text-[#faf9f5] text-base leading-relaxed">{s.fix}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#recursos"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#e8a55a] hover:text-[#faf9f5] transition-colors group"
          >
            Explorar todos os recursos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
