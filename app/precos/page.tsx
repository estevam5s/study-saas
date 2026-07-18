"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Check, Sparkles, ArrowRight, Zap, Crown, Building2, X, HelpCircle } from "lucide-react";
import FAQ from "@/components/landing/FAQ";

const plans = [
  {
    name: "Grátis",
    icon: Zap,
    accent: "#8e8b82",
    monthly: 0,
    yearly: 0,
    tagline: "Para quem está começando a se organizar",
    features: [
      { text: "Cronograma até 7 dias", included: true },
      { text: "Até 3 disciplinas", included: true },
      { text: "Até 100 flashcards", included: true },
      { text: "Revisão espaçada básica", included: true },
      { text: "Estatísticas semanais", included: true },
      { text: "Pomodoro integrado", included: true },
      { text: "IA generativa", included: false },
      { text: "Simulados ilimitados", included: false },
      { text: "Exportar relatórios", included: false },
    ],
    cta: "Começar grátis",
    href: "/login",
    highlight: false,
  },
  {
    name: "Pro",
    icon: Crown,
    accent: "#cc785c",
    monthly: 29,
    yearly: 290,
    tagline: "Para estudantes sérios rumo à aprovação",
    features: [
      { text: "Cronograma ilimitado", included: true },
      { text: "Disciplinas ilimitadas", included: true },
      { text: "Flashcards ilimitados", included: true },
      { text: "Revisão espaçada SM-2", included: true },
      { text: "IA generativa (flashcards, resumos, mapas)", included: true },
      { text: "Simulados ilimitados", included: true },
      { text: "Banco de 12.4 mil questões", included: true },
      { text: "Estatísticas avançadas + relatórios", included: true },
      { text: "Modo offline + sync entre dispositivos", included: true },
    ],
    cta: "Assinar Pro",
    href: "/login",
    highlight: true,
    badge: "Mais popular",
  },
  {
    name: "Institucional",
    icon: Building2,
    accent: "#5db8a6",
    monthly: 89,
    yearly: 890,
    tagline: "Para cursinhos, escolas e equipes de estudo",
    features: [
      { text: "Tudo do plano Pro", included: true },
      { text: "Até 50 contas de usuário", included: true },
      { text: "Gestão de turmas e grupos", included: true },
      { text: "Simulados personalizados por turma", included: true },
      { text: "Relatórios de desempenho coletivo", included: true },
      { text: "API de integração", included: true },
      { text: "Suporte prioritário dedicado", included: true },
      { text: "Onboarding e treinamento", included: true },
      { text: "SLA 99.9% garantido", included: true },
    ],
    cta: "Falar com vendas",
    href: "/login",
    highlight: false,
  },
];

const comparison = [
  { feature: "Cronograma", free: "7 dias", pro: "Ilimitado", inst: "Ilimitado" },
  { feature: "Flashcards", free: "100", pro: "Ilimitado", inst: "Ilimitado" },
  { feature: "IA generativa", free: "—", pro: "Completa", inst: "Completa" },
  { feature: "Simulados", free: "3/mês", pro: "Ilimitado", inst: "Ilimitado" },
  { feature: "Banco de questões", free: "200", pro: "12.400", inst: "12.400" },
  { feature: "Relatórios", free: "Básico", pro: "Avançado", inst: "Coletivo" },
  { feature: "Dispositivos", free: "1", pro: "Ilimitado", inst: "Ilimitado" },
  { feature: "Usuários", free: "1", pro: "1", inst: "50" },
  { feature: "Suporte", free: "Comunidade", pro: "Email", inst: "Dedicado" },
];

const testimonials = [
  { name: "Marina Costa", role: "Aprovada TJ-SP", quote: "O plano Pro pagou-se 1000x. A IA gera flashcards em segundos.", avatar: "https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop" },
  { name: "Rafael Lima", role: "OAB 2026", quote: "Os simulados ilimitados mudaram minha preparação. Recomendo demais.", avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop" },
  { name: "Curso Aprovação", role: "Institucional", quote: "Gerenciamos 3 turmas com o plano Institucional. Suporte impecável.", avatar: "https://images.pexels.com/photos/8090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop" },
];

export default function PrecosPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  useEffect(() => {
    if (!ref.current) return;
    anime({
      targets: ref.current.querySelectorAll("[data-price-enter]"),
      translateY: [40, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(120, { start: 200 }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });
  }, []);

  return (
    <div ref={ref} className="min-h-screen bg-[#faf9f5] mesh-gradient pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-price-enter className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/70 backdrop-blur-sm rounded-full border border-[#e6dfd8] mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#cc785c]" />
            <span className="text-xs font-medium text-[#6c6a64]">Planos simples, sem surpresas</span>
          </div>
          <h1 className="font-display text-5xl lg:text-6xl text-[#141413] tracking-tight leading-tight">
            Invista na sua <span className="italic gradient-text">aprovação</span>
          </h1>
          <p className="text-lg text-[#6c6a64] mt-4 leading-relaxed">
            Comece grátis. Faça upgrade quando precisar. Cancele quando quiser.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-white rounded-full border border-[#e6dfd8] mt-8">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                billing === "monthly" ? "bg-[#141413] text-white" : "text-[#6c6a64] hover:text-[#141413]"
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-2 ${
                billing === "yearly" ? "bg-[#141413] text-white" : "text-[#6c6a64] hover:text-[#141413]"
              }`}
            >
              Anual
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${billing === "yearly" ? "bg-[#5db872] text-white" : "bg-[#5db872]/15 text-[#5db872]"}`}>
                -17%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-6 mb-20">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            const price = billing === "monthly" ? plan.monthly : Math.round(plan.yearly / 12);
            return (
              <div
                key={i}
                data-price-enter
                className={`relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                  plan.highlight
                    ? "bg-[#181715] text-white shadow-2xl ring-2 ring-[#cc785c] scale-[1.02]"
                    : "bg-white border border-[#e6dfd8] hover:shadow-xl"
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#cc785c] text-white text-[10px] font-semibold uppercase tracking-wide rounded-full shadow-lg">
                    {plan.badge}
                  </div>
                )}

                {/* Icon + name */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: plan.highlight ? `${plan.accent}30` : `${plan.accent}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: plan.accent }} />
                  </div>
                  <div>
                    <h3 className={`font-display text-xl ${plan.highlight ? "text-white" : "text-[#141413]"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-xs ${plan.highlight ? "text-white/60" : "text-[#6c6a64]"}`}>
                      {plan.tagline}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className={`text-sm ${plan.highlight ? "text-white/60" : "text-[#8e8b82]"}`}>R$</span>
                    <span className={`font-display text-5xl tracking-tight ${plan.highlight ? "text-white" : "text-[#141413]"}`}>
                      {price}
                    </span>
                    <span className={`text-sm mb-1.5 ${plan.highlight ? "text-white/60" : "text-[#8e8b82]"}`}>
                      /mês
                    </span>
                  </div>
                  {billing === "yearly" && plan.yearly > 0 && (
                    <p className={`text-xs mt-1 ${plan.highlight ? "text-[#e8a55a]" : "text-[#5db872]"}`}>
                      Economize R$ {(plan.monthly * 12 - plan.yearly).toLocaleString("pt-BR")} por ano
                    </p>
                  )}
                </div>

                {/* CTA */}
                <a
                  href={plan.href}
                  className={`block w-full h-12 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 group/btn ${
                    plan.highlight
                      ? "bg-[#cc785c] text-white hover:bg-[#a9583e] shadow-lg hover:shadow-xl"
                      : "bg-[#f5f0e8] text-[#141413] hover:bg-[#cc785c] hover:text-white"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>

                {/* Features */}
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm">
                      {f.included ? (
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ backgroundColor: plan.highlight ? `${plan.accent}30` : `${plan.accent}15` }}
                        >
                          <Check className="w-2.5 h-2.5" style={{ color: plan.accent }} strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-black/5">
                          <X className="w-2.5 h-2.5 text-[#8e8b82]" strokeWidth={2} />
                        </div>
                      )}
                      <span className={f.included ? (plan.highlight ? "text-white/85" : "text-[#3d3d3a]") : (plan.highlight ? "text-white/30" : "text-[#8e8b82] line-through")}>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Comparison table */}
        <div data-price-enter className="bg-white rounded-2xl border border-[#e6dfd8] overflow-hidden mb-20">
          <div className="p-6 border-b border-[#ebe6df]">
            <h2 className="font-display text-2xl text-[#141413] tracking-tight">Compare todos os recursos</h2>
            <p className="text-sm text-[#6c6a64] mt-1">Tudo o que está incluído em cada plano</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#ebe6df]">
                  <th className="text-left p-4 text-xs font-semibold uppercase tracking-wide text-[#8e8b82]">Recurso</th>
                  <th className="text-center p-4 text-xs font-semibold uppercase tracking-wide text-[#8e8b82]">Grátis</th>
                  <th className="text-center p-4 text-xs font-semibold uppercase tracking-wide text-[#cc785c]">Pro</th>
                  <th className="text-center p-4 text-xs font-semibold uppercase tracking-wide text-[#5db8a6]">Institucional</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-[#f5f0e8] hover:bg-[#faf9f5] transition-colors">
                    <td className="p-4 text-sm text-[#141413] font-medium">{row.feature}</td>
                    <td className="p-4 text-center text-sm text-[#6c6a64]">{row.free}</td>
                    <td className="p-4 text-center text-sm text-[#141413] font-semibold bg-[#cc785c]/5">{row.pro}</td>
                    <td className="p-4 text-center text-sm text-[#6c6a64]">{row.inst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Testimonials */}
        <div data-price-enter className="mb-20">
          <h2 className="font-display text-3xl text-[#141413] tracking-tight text-center mb-10">
            Quem usa, <span className="italic gradient-text">aprova</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-price-enter
                className="bg-white rounded-xl p-6 border border-[#e6dfd8] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <p className="text-sm text-[#3d3d3a] leading-relaxed italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-[#141413]">{t.name}</p>
                    <p className="text-xs text-[#cc785c]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div data-price-enter>
          <FAQ />
        </div>
      </div>
    </div>
  );
}
