"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

export default function CTA() {
  return (
    <section className="section-padding bg-[#faf9f5] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-[#181715] overflow-hidden p-10 lg:p-16 text-center"
        >
          <AnimatedBackground />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#cc785c]/15 blur-[120px] rounded-full" />
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e8a55a]" />
              <span className="text-xs font-medium text-[#faf9f5]">Comece hoje · 14 dias grátis</span>
            </motion.div>

            <h2 className="font-display text-4xl lg:text-6xl text-[#faf9f5] tracking-tight leading-[1.05] max-w-3xl mx-auto">
              Transforme sua rotina de estudos em uma <span className="gradient-text-dark italic">máquina de aprovação</span>
            </h2>

            <p className="text-[#a09d96] mt-6 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto font-light">
              Junte-se a mais de 250 mil estudantes que já organizaram seus estudos com
              inteligência. Sem cartão. Sem complicação. Só resultado.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
              <a
                href="#"
                className="group inline-flex items-center gap-2 h-12 px-8 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
              >
                Criar conta gratuita
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 h-12 px-8 bg-white/5 border border-white/10 text-[#faf9f5] text-sm font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                Ver demonstração
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-xs text-[#a09d96]">
              <span>✓ Sem cartão de crédito</span>
              <span>✓ 14 dias premium</span>
              <span>✓ Cancele quando quiser</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
