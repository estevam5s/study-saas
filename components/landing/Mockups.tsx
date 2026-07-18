"use client";

import { motion } from "framer-motion";
import { Laptop, Tablet, Smartphone } from "lucide-react";

export default function Mockups() {
  return (
    <section id="demo" className="section-padding bg-[#faf9f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            Demonstração
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Uma experiência impecável em <span className="italic gradient-text">qualquer tela</span>
          </h2>
          <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
            Notebook, tablet ou celular — sincronização em tempo real, modo offline e
            app PWA instalável. Estude onde estiver.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="relative flex items-end justify-center gap-6 lg:gap-10"
          style={{ perspective: "2000px" }}
        >
          {/* Laptop */}
          <div className="relative" style={{ transform: "rotateX(8deg) rotateY(-2deg)" }}>
            <LaptopMock />
            <div className="absolute -inset-8 -z-10 bg-[#cc785c]/10 blur-3xl rounded-full" />
          </div>

          {/* Tablet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative z-10 hidden md:block"
            style={{ transform: "rotateY(8deg) rotateX(6deg)" }}
          >
            <TabletMock />
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative z-20"
            style={{ transform: "rotateY(12deg) rotateX(4deg)" }}
          >
            <PhoneMock />
          </motion.div>
        </motion.div>

        {/* Device labels */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center gap-8 mt-12 text-xs text-[#6c6a64]"
        >
          <span className="flex items-center gap-1.5">
            <Laptop className="w-3.5 h-3.5" /> Desktop & Notebook
          </span>
          <span className="flex items-center gap-1.5">
            <Tablet className="w-3.5 h-3.5" /> Tablet
          </span>
          <span className="flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" /> Mobile & PWA
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function LaptopMock() {
  return (
    <div className="relative">
      <div className="w-[640px] max-w-full">
        {/* Screen */}
        <div className="bg-[#1a1917] rounded-t-xl p-2 shadow-2xl">
          <div className="bg-[#faf9f5] rounded-lg overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <div className="flex h-full">
              {/* Sidebar */}
              <div className="w-44 bg-[#181715] p-3 hidden sm:block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-md bg-[#cc785c]" />
                  <span className="text-white text-xs font-display">StudyFlow</span>
                </div>
                {["Dashboard", "Cronograma", "Flashcards", "Simulados"].map((item, i) => (
                  <div
                    key={i}
                    className={`text-[10px] py-1.5 px-2 rounded mb-1 ${
                      i === 0 ? "bg-white/10 text-white" : "text-white/40"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Content */}
              <div className="flex-1 p-4">
                <p className="text-[10px] text-[#8e8b82]">Dashboard</p>
                <h3 className="font-display text-lg text-[#141413] mb-3">Bom dia, Marina</h3>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {["47", "82%", "128"].map((v, i) => (
                    <div key={i} className="bg-white rounded-lg p-2 border border-[#ebe6df]">
                      <div className="font-display text-base text-[#141413]">{v}</div>
                      <div className="text-[8px] text-[#8e8b82]">
                        {["Sequência", "Metas", "Revisões"][i]}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-lg p-3 border border-[#ebe6df] h-24">
                  <div className="flex items-end gap-1.5 h-16">
                    {[40, 60, 35, 80, 55, 95, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.06, duration: 0.6 }}
                        className="flex-1 rounded-t"
                        style={{
                          background:
                            i === 5
                              ? "linear-gradient(180deg, #cc785c, #a9583e)"
                              : "#e8e0d2",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Base */}
        <div className="h-2 bg-[#0d0d0c] rounded-b-xl" />
        <div className="h-1.5 bg-[#252320] mx-auto w-1/3 rounded-b-lg" />
      </div>
    </div>
  );
}

function TabletMock() {
  return (
    <div className="w-[260px]">
      <div className="bg-[#1a1917] rounded-2xl p-2.5 shadow-2xl">
        <div className="bg-[#faf9f5] rounded-xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
          <div className="p-3">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[#cc785c]" />
              <span className="font-display text-sm text-[#141413]">Flashcards</span>
            </div>
            <div className="bg-white rounded-xl p-3 border border-[#ebe6df] mb-3">
              <p className="text-[8px] text-[#8e8b82] uppercase">Pergunta</p>
              <p className="text-xs text-[#141413] mt-1 leading-relaxed">
                O que é o princípio da legalidade?
              </p>
              <div className="mt-3 h-px bg-[#ebe6df]" />
              <p className="text-[8px] text-[#cc785c] uppercase mt-2">Resposta</p>
              <p className="text-[10px] text-[#6c6a64] mt-1">
                Ninguém será obrigado a fazer ou deixar de fazer algo senão em virtude de lei.
              </p>
            </div>
            <div className="flex gap-1.5">
              {["Errei", "Difícil", "Bom", "Fácil"].map((b, i) => (
                <div
                  key={i}
                  className="flex-1 text-center text-[8px] py-1.5 rounded"
                  style={{
                    backgroundColor:
                      i === 0 ? "#c6454515" : i === 3 ? "#5db87215" : "#f5f0e8",
                    color: i === 0 ? "#c64545" : i === 3 ? "#5db872" : "#6c6a64",
                  }}
                >
                  {b}
                </div>
              ))}
            </div>
            <div className="mt-3 text-center text-[8px] text-[#8e8b82]">
              Próxima revisão: em 3 dias
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="w-[150px]">
      <div className="bg-[#1a1917] rounded-[2rem] p-1.5 shadow-2xl">
        <div className="bg-[#faf9f5] rounded-[1.5rem] overflow-hidden" style={{ aspectRatio: "9/19" }}>
          <div className="p-2.5">
            <div className="flex justify-center mb-2">
              <div className="w-12 h-1 bg-[#1a1917] rounded-full" />
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-display text-xs text-[#141413]">Pomodoro</span>
              <span className="text-[8px] text-[#5db872]">● foco</span>
            </div>
            <div className="text-center my-4">
              <div className="font-display text-3xl text-[#cc785c] tracking-tight">24:18</div>
              <div className="text-[8px] text-[#8e8b82] mt-1">Ciclo 3 de 4</div>
            </div>
            <div className="relative w-20 h-20 mx-auto mb-3">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8e0d2" strokeWidth="6" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#cc785c"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="264"
                  initial={{ strokeDashoffset: 264 }}
                  whileInView={{ strokeDashoffset: 80 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-[#141413] font-medium">70%</span>
              </div>
            </div>
            <div className="bg-[#cc785c] text-white text-[9px] py-1.5 rounded-lg text-center">
              Pausar
            </div>
            <div className="mt-3 bg-white rounded-lg p-2 border border-[#ebe6df]">
              <p className="text-[8px] text-[#8e8b82]">Estudando agora</p>
              <p className="text-[10px] text-[#141413] mt-0.5">Direito Constitucional</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
