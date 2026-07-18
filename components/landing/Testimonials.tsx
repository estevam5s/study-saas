"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marina Costa",
    role: "Aprovada no concurso TJ-SP",
    avatar: "https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "Em 6 meses com a StudyFlow dobrei meu tempo de estudo e mantive consistência. A revisão espaçada salvou meuDireito Constitucional. Aprovada em 1º lugar.",
    rating: 5,
  },
  {
    name: "Rafael Mendes",
    role: "Medicina - UNICAMP",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "Os flashcards gerados por IA me economizaram dezenas de horas. O cronograma inteligente adapta tudo sozinho quando eu atraso. Surreal.",
    rating: 5,
  },
  {
    name: "Juliana Ferreira",
    role: "ENEM 2025 - 980 pontos",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "As métricas mostravam exatamente onde eu era fraca. Foquei no que importava e minha nota subiu 230 pontos. Recomendo de olhos fechados.",
    rating: 5,
  },
  {
    name: "Lucas Almeida",
    role: "Certificação PMP",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "Usei para minha certificação profissional. Os simulados com correção automática são idênticos ao formato da prova. Passei de primeira.",
    rating: 5,
  },
  {
    name: "Beatriz Nunes",
    role: "Concurso Polícia Federal",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "A gamificação me viciou em estudar. Sequência de 92 dias, nível 34 e medalhas que me mantiveram firme até o dia da prova. Aprovação garantida.",
    rating: 5,
  },
  {
    name: "Pedro Henrique",
    role: "ITA - Engenharia Aeronáutica",
    avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop",
    text: "O modo offline salvou minha rotina nas viagens. Estudo no metrô, no busão, em qualquer lugar. Quando volto a internet, tudo sincroniza sozinho.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex justify-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#e8a55a] text-[#e8a55a]" />
            ))}
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            Depoimentos
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Resultados reais de <span className="italic gradient-text">estudantes reais</span>
          </h2>
          <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
            Mais de 12.000 avaliações com nota média 4.9. Histórias de aprovação construídas
            com método e constância.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group bg-white rounded-2xl p-6 border border-[#e6dfd8] feature-card-hover relative overflow-hidden"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-[#cc785c]/10" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-[#e8a55a] text-[#e8a55a]" />
                ))}
              </div>
              <p className="text-sm text-[#3d3d3a] leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#ebe6df]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold text-[#141413]">{t.name}</p>
                  <p className="text-xs text-[#6c6a64]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
