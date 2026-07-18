"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  FileText,
  Network,
  MessageSquare,
  ListChecks,
  Target,
  RefreshCcw,
  Wand2,
  ArrowRight,
} from "lucide-react";

const aiFeatures = [
  {
    icon: Sparkles,
    title: "Flashcards automáticos",
    desc: "Envie um PDF, uma transcrição de vídeo ou suas anotações e a IA cria um deck completo de flashcards prontos para revisão espaçada.",
  },
  {
    icon: FileText,
    title: "Resumos inteligentes",
    desc: "Conteúdos longos viram resumos estruturados em segundos, com os pontos-chave destacados e prontos para revisão.",
  },
  {
    icon: Network,
    title: "Mapas mentais gerados",
    desc: "A IA conecta conceitos e gera mapas mentais visuais para você entender relações entre temas complexos.",
  },
  {
    icon: MessageSquare,
    title: "TutorIA 24h",
    desc: "Tire dúvidas a qualquer hora. Explique o que não entendeu, peça analogias e exemplos adaptados ao seu nível.",
  },
  {
    icon: ListChecks,
    title: "Geração de questões",
    desc: "Crie listas personalizadas por dificuldade, banca e estilo de prova — com gabarito comentado pela IA.",
  },
  {
    icon: Target,
    title: "Planos de estudo sob medida",
    desc: "Informe seu objetivo, prazo e tempo disponível. A IA monta um plano completo e adaptável automaticamente.",
  },
  {
    icon: RefreshCcw,
    title: "Reorganização dinâmica",
    desc: "Quando você atrasa ou adianta, a IA recalibra todo o cronograma para manter você no caminho certo.",
  },
];

export default function AISection() {
  return (
    <section id="ia" className="section-padding bg-[#181715] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#cc785c]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5db8a6]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full mb-4">
            <Wand2 className="w-3.5 h-3.5 text-[#e8a55a]" />
            <span className="text-xs font-medium text-[#faf9f5]">Inteligência Artificial</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-[#faf9f5] tracking-tight">
            Uma IA dedicada ao seu <span className="gradient-text-dark italic">desempenho</span>
          </h2>
          <p className="text-[#a09d96] mt-4 text-lg leading-relaxed">
            Não é mais uma ferramenta genérica. É uma inteligência treinada para entender
            como você estuda e potencializar cada minuto da sua rotina.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Visual mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="glass-dark rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#cc785c] to-[#e8a55a] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#faf9f5]">TutorIA</p>
                  <p className="text-[10px] text-[#a09d96]">Online agora</p>
                </div>
              </div>

              {/* Chat */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-end">
                  <div className="max-w-[80%] bg-[#cc785c] text-white text-sm rounded-2xl rounded-tr-md px-3.5 py-2.5">
                    Resuma o capítulo de Direito Constitucional e crie 10 flashcards.
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[88%] bg-white/10 text-[#faf9f5] text-sm rounded-2xl rounded-tl-md px-3.5 py-2.5">
                    Pronto! Resumi os 23 pontos-chave em 4 blocos temáticos e gerei 10
                    flashcards. Quer que eu já agende as revisões espaçadas?
                  </div>
                </motion.div>
              </div>

              {/* Generated flashcards preview */}
              <div className="space-y-2">
                {["Princípio da Legalidade", "Separação dos Poderes", "Direitos Fundamentais"].map(
                  (card, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.15, duration: 0.4 }}
                      className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 border border-white/5"
                    >
                      <Brain className="w-3.5 h-3.5 text-[#e8a55a] shrink-0" />
                      <span className="text-xs text-[#faf9f5]">{card}</span>
                      <span className="ml-auto text-[10px] text-[#5db872]">Gerado</span>
                    </motion.div>
                  ),
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 border border-white/5">
                <input
                  disabled
                  placeholder="Pergunte algo à IA..."
                  className="flex-1 bg-transparent text-xs text-[#faf9f5] placeholder:text-[#a09d96] outline-none"
                />
                <ArrowRight className="w-3.5 h-3.5 text-[#cc785c]" />
              </div>
            </div>
          </motion.div>

          {/* Feature list */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {aiFeatures.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="group rounded-2xl p-5 bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-[#cc785c]/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#cc785c]/20 to-[#e8a55a]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-[#e8a55a]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-lg text-[#faf9f5] mb-1.5">{f.title}</h3>
                  <p className="text-xs text-[#a09d96] leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
