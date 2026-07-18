"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  Brain,
  CalendarX,
  TrendingDown,
  Layers,
  Repeat,
} from "lucide-react";

const problems = [
  {
    icon: CalendarX,
    title: "Falta de organização",
    desc: "Você não sabe o que estudar, quando estudar e nem quanto tempo dedicar a cada matéria.",
  },
  {
    icon: Repeat,
    title: "Revisões esquecidas",
    desc: "Conteúdos são esquecidos por não seguir um método de revisão espaçada e sistemática.",
  },
  {
    icon: Layers,
    title: "Material espalhado",
    desc: "PDFs, vídeos, anotações e flashcards em apps diferentes. Nada conversa entre si.",
  },
  {
    icon: TrendingDown,
    title: "Sem métricas reais",
    desc: "Você estuda há meses, mas não sabe se está evoluindo ou onde estão seus pontos fracos.",
  },
  {
    icon: Brain,
    title: "Sobrecarga mental",
    desc: "Planejar, revisar, fazer resumos e resolver questões consome tempo que deveria ser de estudo.",
  },
  {
    icon: AlertCircle,
    title: "Falta de motivação",
    desc: "Sem sequência, metas claras e conquistas, a disciplina desmorona em poucas semanas.",
  },
];

export default function Problems() {
  return (
    <section className="section-padding bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            O problema
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Estudar sem método custa <span className="italic">tempo e aprovações</span>
          </h2>
          <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
            A maioria dos estudantes falha não por falta de esforço, mas por falta de sistema.
            Conheça os gargalos que sabotam sua evolução.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-[#e6dfd8] feature-card-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-[#c64545]/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#c64545]" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-[#141413] mb-2">{p.title}</h3>
                <p className="text-sm text-[#6c6a64] leading-relaxed">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
