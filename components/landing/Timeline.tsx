"use client";

import { motion } from "framer-motion";
import { Rocket, Users, Award, Crown, TrendingUp } from "lucide-react";

const milestones = [
  {
    icon: Rocket,
    period: "Semana 1",
    title: "Setup inteligente",
    desc: "IA cria seu cronograma, organiza seus materiais e define metas realistas com base no tempo disponível.",
    stat: "+12% foco",
  },
  {
    icon: Users,
    period: "Mês 1",
    title: "Hábito consolidado",
    desc: "Sequência de estudos, revisões automáticas e primeiro simulado. Você sente a diferença na rotina.",
    stat: "+28% retenção",
  },
  {
    icon: TrendingUp,
    period: "Mês 3",
    title: "Evolução visível",
    desc: "Gráficos mostram ganho consistente de desempenho. Pontos fracos viram pontos fortes.",
    stat: "+45% acertos",
  },
  {
    icon: Award,
    period: "Mês 6",
    title: "Domínio do conteúdo",
    desc: "Cobertura completa do edital, revisões espaçadas maduras e simulados acima da média.",
    stat: "+67% desempenho",
  },
  {
    icon: Crown,
    period: "Dia da prova",
    title: "Aprovação",
    desc: "Você chega confiante, bem preparado e com domínio do conteúdo. O resultado é consequência.",
    stat: "Aprovado",
  },
];

export default function Timeline() {
  return (
    <section className="section-padding bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            Evolução
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Da primeira semana à <span className="italic gradient-text">aprovação</span>
          </h2>
          <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
            Veja o caminho típico de um estudante que usa a StudyFlow com constância.
            Cada marco é mensurável e visível no seu dashboard.
          </p>
        </motion.div>

        <div className="relative">
          {/* Central line */}
          <div className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#cc785c] via-[#e8a55a] to-[#5db8a6]" />

          <div className="space-y-12">
            {milestones.map((m, i) => {
              const Icon = m.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center gap-6 ${
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-12 h-12 rounded-full bg-white border-2 border-[#cc785c] flex items-center justify-center shadow-lg"
                    >
                      <Icon className="w-5 h-5 text-[#cc785c]" strokeWidth={1.5} />
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Card */}
                  <div className="ml-20 lg:ml-0 lg:w-1/2 lg:px-8">
                    <div className="bg-white rounded-2xl p-5 border border-[#e6dfd8] shadow-sm feature-card-hover">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-[#cc785c]">
                          {m.period}
                        </span>
                        <span className="text-xs font-medium text-[#5db872] bg-[#5db872]/10 px-2 py-0.5 rounded">
                          {m.stat}
                        </span>
                      </div>
                      <h3 className="font-display text-xl text-[#141413] mb-1.5">{m.title}</h3>
                      <p className="text-sm text-[#6c6a64] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
