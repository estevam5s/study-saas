"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { ArrowRight, Menu, X, Sparkles, Terminal, BookOpen, Brain, Calendar, TrendingUp, Target } from "lucide-react";

const navItems = [
  { label: "Recursos", href: "#recursos" },
  { label: "Inteligência Artificial", href: "#ia" },
  { label: "Demonstração", href: "#demo" },
  { label: "Preços", href: "#precos" },
];

const floatingCards = [
  { icon: Brain, label: "IA Flashcards", desc: "Geração automática", x: "5%", y: "22%", delay: 0, accent: "#cc785c" },
  { icon: Calendar, label: "Cronograma", desc: "Adaptável por IA", x: "72%", y: "16%", delay: 0.6, accent: "#5db8a6" },
  { icon: TrendingUp, label: "Evolução", desc: "+34% desempenho", x: "3%", y: "66%", delay: 0.3, accent: "#e8a55a" },
  { icon: Target, label: "Metas semanais", desc: "Concluídas hoje", x: "78%", y: "70%", delay: 0.9, accent: "#cc785c" },
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const root = rootRef.current;

    // Page-load animation timeline
    const tl = anime.timeline({
      easing: "cubicBezier(0.22,1,0.36,1)",
    });

    tl.add({
      targets: root.querySelectorAll("[data-hero-load]"),
      translateY: [40, 0],
      opacity: [0, 1],
      filter: ["blur(12px)", "blur(0px)"],
      duration: 1000,
      delay: anime.stagger(120, { start: 200 }),
    });

    // Badge pulse
    tl.add(
      {
        targets: root.querySelector("[data-hero-badge]"),
        scale: [0.9, 1],
        opacity: [0, 1],
        duration: 600,
        easing: "easeOutBack",
      },
      "-=700",
    );

    // Headline stagger by word
    tl.add(
      {
        targets: root.querySelectorAll("[data-hero-word]"),
        translateY: [60, 0],
        opacity: [0, 1],
        rotateX: [40, 0],
        duration: 1100,
        delay: anime.stagger(90, { start: 400 }),
        easing: "cubicBezier(0.22,1,0.36,1)",
      },
      "-=900",
    );

    // Subheadline
    tl.add(
      {
        targets: root.querySelector("[data-hero-sub]"),
        translateY: [24, 0],
        opacity: [0, 1],
        duration: 800,
      },
      "-=600",
    );

    // CTAs
    tl.add(
      {
        targets: root.querySelectorAll("[data-hero-cta]"),
        translateY: [20, 0],
        opacity: [0, 1],
        scale: [0.96, 1],
        duration: 700,
        delay: anime.stagger(100),
      },
      "-=500",
    );

    // Trust line
    tl.add(
      {
        targets: root.querySelectorAll("[data-hero-trust]"),
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 600,
        delay: anime.stagger(80),
      },
      "-=400",
    );

    // Floating cards
    tl.add(
      {
        targets: root.querySelectorAll("[data-hero-card]"),
        opacity: [0, 1],
        scale: [0.8, 1],
        translateX: [(_: number, i: number) => (i % 2 === 0 ? -30 : 30), 0],
        duration: 900,
        delay: anime.stagger(150, { start: 600 }),
        easing: "easeOutBack",
      },
      "-=400",
    );

    // Mockup 3D entrance
    tl.add(
      {
        targets: root.querySelector("[data-hero-mockup]"),
        translateY: [80, 0],
        opacity: [0, 1],
        rotateX: [12, 6],
        scale: [0.94, 1],
        duration: 1200,
        easing: "cubicBezier(0.22,1,0.36,1)",
      },
      "-=1000",
    );

    // Scroll cue
    tl.add(
      {
        targets: root.querySelector("[data-hero-cue]"),
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 600,
      },
      "-=300",
    );

    // Continuous float on cards
    anime({
      targets: root.querySelectorAll("[data-hero-card]"),
      translateY: [0, -12, 0],
      duration: 6000,
      delay: anime.stagger(800),
      easing: "easeInOutSine",
      loop: true,
      direction: "alternate",
    });

    // Scroll parallax on mockup + cards
    const onScroll = () => {
      const y = window.scrollY;
      const mockup = root.querySelector("[data-hero-mockup]") as HTMLElement | null;
      if (mockup) {
        mockup.style.transform = `perspective(1600px) rotateX(6deg) rotateY(-1deg) translateY(${y * 0.12}px)`;
      }
      const cards = root.querySelectorAll("[data-hero-card]") as NodeListOf<HTMLElement>;
      cards.forEach((c, i) => {
        const factor = i % 2 === 0 ? 0.18 : -0.14;
        c.style.transform = `translateY(${y * factor}px)`;
      });
      const headline = root.querySelector("[data-hero-headline]") as HTMLElement | null;
      if (headline) {
        headline.style.transform = `translateY(${y * 0.08}px)`;
        headline.style.opacity = String(Math.max(0, 1 - y / 600));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen pt-28 pb-20 overflow-hidden noise-overlay"
    >
      {/* Background mesh — design system cream + coral */}
      <div className="absolute inset-0 mesh-gradient" />
      {/* Coral gradient blobs (command-prompt reference, adapted to warm palette) */}
      <div className="absolute -right-40 -top-10 blur-3xl z-0 pointer-events-none flex flex-col items-end gap-8 opacity-60">
        <div className="h-40 w-[40rem] rounded-full bg-gradient-to-b from-[#cc785c] to-[#e8a55a] blur-[7rem]" />
        <div className="h-40 w-[30rem] rounded-full bg-gradient-to-b from-[#a9583e] to-[#5db8a6] blur-[7rem]" />
        <div className="h-40 w-[24rem] rounded-full bg-gradient-to-b from-[#e8a55a] to-[#cc785c] blur-[7rem]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow badge */}
        <div data-hero-load className="flex justify-center mb-7">
          <div
            data-hero-badge
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/70 backdrop-blur-sm rounded-full border border-[#e6dfd8] shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#cc785c]" />
            <span className="text-xs font-medium text-[#6c6a64] tracking-wide">
              Nova versão 3.0 · IA generativa para estudos
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#cc785c]" />
          </div>
        </div>

        {/* Headline */}
        <h1
          data-hero-headline
          className="text-center font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.05] tracking-display text-[#141413] max-w-5xl mx-auto"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span data-hero-load className="block">
            {["Toda", "a", "sua", "rotina", "de", "estudos"].map((w, i) => (
              <span
                key={i}
                data-hero-word
                className="inline-block mr-[0.25em]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {w}
              </span>
            ))}
          </span>
          <span data-hero-load className="block">
            {["em", "um", "só"].map((w, i) => (
              <span key={i} data-hero-word className="inline-block mr-[0.25em]">
                {w}
              </span>
            ))}
            <span data-hero-word className="inline-block gradient-text font-medium italic">
              lugar
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          data-hero-sub
          className="text-center mt-7 max-w-2xl mx-auto text-lg sm:text-xl text-[#3d3d3a] leading-relaxed font-light opacity-0"
        >
          Cronogramas inteligentes, flashcards com IA, revisão espaçada, simulados e
          métricas de evolução. A plataforma completa para estudantes, concurseiros e
          vestibulandos que querem chegar mais longe.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
          <a
            data-hero-cta
            href="#"
            className="group inline-flex items-center gap-2 h-12 px-7 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 opacity-0"
          >
            Começar gratuitamente
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            data-hero-cta
            href="#demo"
            className="inline-flex items-center gap-2 h-12 px-7 bg-white/60 backdrop-blur-sm text-[#141413] text-sm font-medium rounded-lg border border-[#e6dfd8] hover:bg-white transition-all duration-300 opacity-0"
          >
            Ver demonstração
          </a>
        </div>

        {/* Trust line */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-xs text-[#6c6a64]">
          {["Sem cartão de crédito", "14 dias premium grátis", "Cancele quando quiser"].map((t, i) => (
            <span key={i} data-hero-trust className="inline-flex items-center gap-1.5 opacity-0">
              <span className="w-3.5 h-3.5 rounded-full bg-[#5db872]/20 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5db872]" />
              </span>
              {t}
            </span>
          ))}
        </div>

        {/* Central mockup with floating cards */}
        <div
          className="relative mt-16 lg:mt-20 mx-auto max-w-5xl opacity-0"
          data-hero-mockup
          style={{ perspective: "1600px" }}
        >
          {/* Floating cards */}
          {floatingCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                data-hero-card
                className="absolute z-20 hidden lg:block opacity-0"
                style={{ left: card.x, top: card.y }}
              >
                <div className="glass-dark rounded-2xl p-4 w-56 shadow-2xl">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${card.accent}33` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.accent }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{card.label}</p>
                      <p className="text-xs text-white/60 mt-0.5">{card.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Main dashboard mockup — command-prompt terminal styled */}
          <HeroMockup />

          {/* Glow under mockup */}
          <div
            className="absolute -inset-4 -z-10 blur-3xl opacity-50"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(204,120,92,0.25), transparent 70%)",
            }}
          />
        </div>
      </div>

      {/* Scroll cue */}
      <div data-hero-cue className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 opacity-0">
        <div className="w-5 h-9 rounded-full border-2 border-[#cc785c]/40 flex justify-center pt-1.5">
          <div className="w-1 h-1.5 bg-[#cc785c] rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10"
      style={{ transform: "rotateX(6deg) rotateY(-1deg)", transformStyle: "preserve-3d" }}
    >
      {/* Window chrome — terminal style */}
      <div className="bg-[#1a1917] px-4 py-3 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8624a]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8a55a]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#5db872]" />
        </div>
        <div className="flex-1 flex items-center justify-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#cc785c]" />
          <span className="text-xs text-white/40 font-mono">app.studyflow.com.br — study session</span>
        </div>
        <span className="text-[10px] text-[#5db872] font-mono">● online</span>
      </div>

      {/* App content */}
      <div className="bg-[#faf9f5] flex" style={{ minHeight: "480px" }}>
        {/* Sidebar */}
        <div className="w-14 lg:w-52 bg-[#1a1917] py-4 flex flex-col gap-1 border-r border-white/5 shrink-0">
          <div className="px-3 lg:px-4 mb-4 hidden lg:block">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-[#cc785c] flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-white text-sm">StudyFlow</span>
            </div>
          </div>
          {[
            { icon: Terminal, label: "Dashboard", active: true },
            { icon: Calendar, label: "Cronograma" },
            { icon: Brain, label: "Flashcards" },
            { icon: Target, label: "Metas" },
            { icon: TrendingUp, label: "Evolução" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 lg:px-4 py-2 text-xs ${
                  item.active ? "bg-white/5 text-white border-l-2 border-[#cc785c]" : "text-white/40"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden lg:inline">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Main panel */}
        <div className="flex-1 p-5 lg:p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs text-[#8e8b82]">Bom dia, Marina</p>
              <h3 className="font-display text-2xl text-[#141413] mt-0.5">Seu dashboard</h3>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1.5 bg-[#efe9de] rounded-lg text-xs text-[#6c6a64] flex items-center gap-1.5">
                <Terminal className="w-3 h-3" />
                2h 14min hoje
              </div>
              <div className="px-3 py-1.5 bg-[#cc785c] text-white rounded-lg text-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                Foco
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: "Sequência", value: "47", trend: "+5" },
              { label: "Metas", value: "82%", trend: "+12%" },
              { label: "Revisões", value: "128", trend: "+8" },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-[#ebe6df]">
                <p className="text-[10px] text-[#8e8b82] uppercase tracking-wide">{stat.label}</p>
                <div className="flex items-end gap-1.5 mt-1">
                  <span className="font-display text-2xl text-[#141413]">{stat.value}</span>
                  <span className="text-[10px] text-[#5db872] mb-1">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart + tasks */}
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 bg-white rounded-xl p-4 border border-[#ebe6df]">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium text-[#141413]">Tempo de estudo</p>
                <span className="text-[10px] text-[#8e8b82]">Últimos 7 dias</span>
              </div>
              <div className="flex items-end gap-2 h-28">
                {[45, 62, 38, 78, 55, 92, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{
                      height: `${h}%`,
                      background:
                        i === 5
                          ? "linear-gradient(180deg, #cc785c, #a9583e)"
                          : "linear-gradient(180deg, #e8e0d2, #d4c8b4)",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-2 bg-white rounded-xl p-4 border border-[#ebe6df]">
              <p className="text-xs font-medium text-[#141413] mb-3">Próximas revisões</p>
              <div className="space-y-2">
                {[
                  { subj: "Direito Constit.", time: "hoje" },
                  { subj: "Matemática", time: "amanhã" },
                  { subj: "Português", time: "qui" },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between text-[10px]">
                    <span className="text-[#3d3d3a]">{r.subj}</span>
                    <span className="px-1.5 py-0.5 bg-[#5db8a6]/15 text-[#3a8a7a] rounded">
                      {r.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
