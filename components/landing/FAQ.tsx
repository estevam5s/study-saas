"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "A StudyFlow é gratuita?",
    a: "Sim! Você começa com o plano gratuito para sempre, com recursos essenciais. Para desbloquear IA ilimitada, flashcards automáticos e relatórios avançados, oferecemos planos premium a partir de R$ 19/mês e 14 dias grátis para testar.",
  },
  {
    q: "Para quais tipos de estudo a plataforma serve?",
    a: "Para todos: concursos, ENEM, vestibulares, universitários, pós-graduação, certificações profissionais, concursos militares, cursos técnicos e estudos corporativos. Qualquer pessoa que queira organizar seu aprendizado.",
  },
  {
    q: "Como funciona a IA da StudyFlow?",
    a: "Ela cria flashcards a partir do seu material, resume conteúdos, gera mapas mentais, tira dúvidas 24h, explica tópicos em diferentes níveis, monta planos de estudo e reorganiza seu cronograma automaticamente conforme seu progresso.",
  },
  {
    q: "Funciona offline?",
    a: "Sim. A StudyFlow é um PWA instalável que funciona em modo offline. Você estuda sem internet e, assim que a conexão volta, tudo é sincronizado automaticamente entre seus dispositivos.",
  },
  {
    q: "Posso usar em mais de um dispositivo?",
    a: "Com certeza. A sincronização é em tempo real entre celular, tablet e notebook. Seus cronogramas, flashcards, métricas e histórico ficam disponíveis em qualquer lugar.",
  },
  {
    q: "Como funciona a revisão espaçada?",
    a: "Usamos o algoritmo SM-2 (o mesmo do Anki), que agenda cada revisão no momento ótimo em que sua memória começa a falhar. Isso aumenta a retenção em até 5x comparado a revisões aleatórias.",
  },
  {
    q: "Meus dados estão seguros?",
    a: "Sim. Todos os dados são criptografados em trânsito e em repouso. Nunca vendemos seus dados e você tem controle total sobre o que é compartilhado. Conta com autenticação robusta e auditoria de sessões.",
  },
  {
    q: "Tem banco de questões e simulados?",
    a: "Sim, milhares de questões reais organizadas por banca, assunto, ano e dificuldade. Você monta simulados personalizados e recebe correção automática com análise detalhada dos seus erros.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-[#faf9f5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            FAQ
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Perguntas <span className="italic gradient-text">frequentes</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-white rounded-xl border border-[#e6dfd8] overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-lg text-[#141413]">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0"
                >
                  <ChevronDown className="w-4 h-4 text-[#cc785c]" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-[#6c6a64] leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm text-[#6c6a64] mt-10"
        >
          Ainda com dúvidas?{" "}
          <a href="#" className="text-[#cc785c] font-medium hover:underline">
            Fale com nosso time
          </a>
        </motion.p>
      </div>
    </section>
  );
}
