"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import Link from "next/link";
import {
  Clock,
  Target,
  Flame,
  Award,
  TrendingUp,
  Brain,
  Zap,
  ClipboardCheck,
  Repeat,
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  Calendar,
  Trophy,
} from "lucide-react";
import PageHeader from "@/components/app/PageHeader";

const stats = [
  { icon: Clock, label: "Tempo hoje", value: "2h 14min", trend: "+18%", color: "#cc785c" },
  { icon: Target, label: "Meta semanal", value: "82%", trend: "+12%", color: "#5db8a6" },
  { icon: Flame, label: "Sequência", value: "47 dias", trend: "Recorde", color: "#e8a55a" },
  { icon: Award, label: "Nível atual", value: "28", trend: "+3", color: "#cc785c" },
];

const todayTasks = [
  { subj: "Direito Constitucional", topic: "Princípios Fundamentais", time: "45min", done: true },
  { subj: "Português", topic: "Crase — revisão espaçada", time: "20min", done: true },
  { subj: "Matemática", topic: "Equações do 2º grau", time: "60min", done: false },
  { subj: "História", topic: "Era Vargas — mapa mental", time: "30min", done: false },
  { subj: "Revisão", topic: "Flashcards — Direito Penal", time: "15min", done: false },
];

const upcomingReviews = [
  { subj: "Direito Constit.", when: "Hoje", count: 12, color: "#cc785c" },
  { subj: "Português", when: "Amanhã", count: 8, color: "#5db8a6" },
  { subj: "Matemática", when: "Quinta", count: 15, color: "#e8a55a" },
  { subj: "História", when: "Sexta", count: 6, color: "#cc785c" },
];

const quickActions = [
  { icon: Brain, label: "TutorIA", desc: "Tire dúvidas", href: "/app/tutor-ia", color: "#cc785c" },
  { icon: Zap, label: "Flashcards", desc: "63 pendentes", href: "/app/flashcards", color: "#e8a55a" },
  { icon: ClipboardCheck, label: "Simulado", desc: "Iniciar prova", href: "/app/simulados", color: "#5db8a6" },
  { icon: Repeat, label: "Revisão", desc: "12 cartões", href: "/app/revisao", color: "#cc785c" },
];

const subjectDistribution = [
  { name: "Direito Const.", pct: 32, color: "#cc785c" },
  { name: "Português", pct: 24, color: "#5db8a6" },
  { name: "Matemática", pct: 18, color: "#e8a55a" },
  { name: "História", pct: 14, color: "#a9583e" },
  { name: "Geografia", pct: 12, color: "#5db8a6" },
];

const aiSuggestions = [
  { text: "Você errou 4 questões de Direito Penal. Que tal um simulado focado?", icon: Brain, color: "#cc785c" },
  { text: "Sua sequência de 47 dias está em risco. Estude hoje 30min!", icon: Flame, color: "#e8a55a" },
  { text: "Matemática está 20% abaixo da média. Aumente a carga semanal.", icon: TrendingUp, color: "#5db8a6" },
];

const heatmapDays = Array.from({ length: 35 }).map((_, i) => {
  const level = [0, 1, 2, 1, 3, 2, 4, 1, 2, 3, 0, 1, 2, 4, 3, 1, 2, 0, 1, 3, 2, 4, 1, 2, 3, 0, 1, 2, 3, 4, 2, 1, 0, 2, 3];
  return level[i];
});

const heatmapColors = ["#f5f0e8", "#e8d5c4", "#d9b394", "#cc785c", "#a9583e"];

export default function DashboardPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    anime({
      targets: root.querySelectorAll("[data-page-enter]"),
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 700,
      delay: anime.stagger(70, { start: 80 }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });

    anime({
      targets: root.querySelectorAll("[data-bar]"),
      scaleY: [0, 1],
      duration: 900,
      delay: anime.stagger(80, { start: 400 }),
      easing: "easeOutExpo",
    });

    root.querySelectorAll("[data-progress]").forEach((p) => {
      const el = p as HTMLElement;
      const target = el.dataset.progress || "0";
      anime({
        targets: el,
        width: ["0%", `${target}%`],
        duration: 1200,
        delay: 500,
        easing: "easeOutCubic",
      });
    });

    root.querySelectorAll("[data-ring]").forEach((ring) => {
      const el = ring as HTMLElement;
      const pct = parseFloat(el.dataset.ring || "0");
      const circumference = 2 * Math.PI * 52;
      anime({
        targets: el,
        strokeDasharray: [circumference, circumference],
        strokeDashoffset: [circumference, circumference - (circumference * pct) / 100],
        duration: 1600,
        delay: 600,
        easing: "easeOutCubic",
      });
    });

    root.querySelectorAll("[data-counter]").forEach((c) => {
      const el = c as HTMLElement;
      const target = parseFloat(el.dataset.counter || "0");
      const obj = { v: 0 };
      anime({
        targets: obj,
        v: target,
        duration: 1600,
        easing: "easeOutCubic",
        round: 1,
        update: () => {
          el.textContent = Math.round(obj.v).toLocaleString("pt-BR");
        },
      });
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader
        title="Bom dia, Marina"
        subtitle="Você está a 3 metas de concluir a semana. Continue assim!"
        action={
          <button className="h-10 px-4 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] transition-all flex items-center gap-2 shadow-md hover:shadow-lg">
            <Zap className="w-4 h-4" /> Iniciar Pomodoro
          </button>
        }
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              data-page-enter
              className="bg-white rounded-xl p-5 border border-[#e6dfd8] hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${s.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: s.color }} strokeWidth={1.5} />
                </div>
                <span className="text-[10px] font-medium text-[#5db872] bg-[#5db872]/10 px-2 py-0.5 rounded">
                  {s.trend}
                </span>
              </div>
              <p className="text-xs text-[#8e8b82] uppercase tracking-wide">{s.label}</p>
              <p className="font-display text-2xl text-[#141413] mt-0.5">{s.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly chart */}
        <div data-page-enter className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-xl text-[#141413]">Tempo de estudo</h3>
              <p className="text-xs text-[#8e8b82] mt-0.5">Últimos 7 dias · 14h 32min total</p>
            </div>
            <span className="text-xs text-[#5db872] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +22%
            </span>
          </div>
          <div className="flex items-end gap-3 h-48">
            {[
              { day: "Seg", h: 45 },
              { day: "Ter", h: 62 },
              { day: "Qua", h: 38 },
              { day: "Qui", h: 78 },
              { day: "Sex", h: 55 },
              { day: "Sáb", h: 92 },
              { day: "Dom", h: 70 },
            ].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <div
                  data-bar
                  className="w-full rounded-t-md origin-bottom transition-all duration-300 group-hover:opacity-80"
                  style={{
                    height: `${d.h}%`,
                    background:
                      i === 5
                        ? "linear-gradient(180deg, #cc785c, #a9583e)"
                        : "linear-gradient(180deg, #e8e0d2, #d4c8b4)",
                  }}
                />
                <span className="text-[10px] text-[#8e8b82]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Goal ring */}
        <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8] flex flex-col items-center justify-center">
          <h3 className="font-display text-xl text-[#141413] self-start mb-2">Meta semanal</h3>
          <div className="relative w-40 h-40 my-2">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#f5f0e8" strokeWidth="10" />
              <circle
                data-ring="82"
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="327"
                strokeDashoffset="327"
              />
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#cc785c" />
                  <stop offset="100%" stopColor="#e8a55a" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl text-[#141413]">82%</span>
              <span className="text-[10px] text-[#8e8b82]">concluído</span>
            </div>
          </div>
          <p className="text-xs text-[#6c6a64] text-center">Faltam 4h 18min para a meta</p>
        </div>

        {/* Quick actions */}
        <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <h3 className="font-display text-xl text-[#141413] mb-4">Ações rápidas</h3>
          <div className="space-y-2">
            {quickActions.map((a, i) => {
              const Icon = a.icon;
              return (
                <Link
                  key={i}
                  href={a.href}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[#ebe6df] hover:border-[#cc785c]/30 hover:bg-[#f5f0e8] transition-all group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${a.color}15` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: a.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#141413]">{a.label}</p>
                    <p className="text-[10px] text-[#6c6a64]">{a.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8e8b82] group-hover:text-[#cc785c] group-hover:translate-x-0.5 transition-all" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Today tasks */}
        <div data-page-enter className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-xl text-[#141413]">Tarefas de hoje</h3>
            <Link href="/app/cronograma" className="text-xs text-[#cc785c] font-medium hover:underline">
              Ver cronograma →
            </Link>
          </div>
          <div className="space-y-2">
            {todayTasks.map((t, i) => {
              const Icon = t.done ? CheckCircle2 : Circle;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[#ebe6df] hover:bg-[#faf9f5] transition-colors group"
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-colors ${t.done ? "text-[#5db872]" : "text-[#8e8b82] group-hover:text-[#cc785c]"}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${t.done ? "line-through text-[#8e8b82]" : "text-[#141413]"}`}>
                      {t.topic}
                    </p>
                    <p className="text-[10px] text-[#6c6a64]">{t.subj}</p>
                  </div>
                  <span className="text-[10px] text-[#8e8b82] bg-[#f5f0e8] px-2 py-1 rounded">
                    {t.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming reviews */}
        <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <div className="flex items-center gap-2 mb-5">
            <Repeat className="w-4 h-4 text-[#cc785c]" />
            <h3 className="font-display text-xl text-[#141413]">Próximas revisões</h3>
          </div>
          <div className="space-y-3">
            {upcomingReviews.map((r, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${r.color}15` }}
                >
                  <span className="font-display text-base" style={{ color: r.color }} data-counter={r.count}>
                    0
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#141413] font-medium">{r.subj}</p>
                  <p className="text-[10px] text-[#6c6a64]">{r.when}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#8e8b82] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>

        {/* Subject distribution */}
        <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <h3 className="font-display text-xl text-[#141413] mb-5">Distribuição por matéria</h3>
          <div className="space-y-3.5">
            {subjectDistribution.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#3d3d3a] font-medium">{s.name}</span>
                  <span className="text-[#8e8b82]">{s.pct}%</span>
                </div>
                <div className="h-2 bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    data-progress={s.pct}
                    className="h-full rounded-full"
                    style={{ width: "0%", backgroundColor: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study heatmap */}
        <div data-page-enter className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-xl text-[#141413]">Atividade</h3>
              <p className="text-xs text-[#8e8b82] mt-0.5">Últimas 5 semanas</p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#8e8b82]">
              <span>Menos</span>
              {heatmapColors.map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
              ))}
              <span>Mais</span>
            </div>
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-1.5">
            {heatmapDays.map((level, i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-sm transition-transform hover:scale-125 cursor-pointer"
                style={{ backgroundColor: heatmapColors[level] }}
                title={`${level * 45} min`}
              />
            ))}
          </div>
        </div>

        {/* AI suggestions */}
        <div data-page-enter className="lg:col-span-3 rounded-2xl p-6 bg-gradient-to-br from-[#141413] to-[#1f1e1b] text-white relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#cc785c]/15 blur-3xl rounded-full" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-5 h-5 text-[#e8a55a]" />
              <h3 className="font-display text-xl">Sugestões da IA</h3>
              <span className="text-[10px] px-2 py-0.5 bg-[#e8a55a]/20 text-[#e8a55a] rounded-full font-medium">Beta</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {aiSuggestions.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className="rounded-xl bg-white/5 border border-white/5 p-4 hover:bg-white/[0.08] hover:border-white/10 transition-all cursor-pointer group"
                  >
                    <Icon className="w-5 h-5 mb-3 group-hover:scale-110 transition-transform" style={{ color: s.color }} />
                    <p className="text-sm text-white/80 leading-relaxed">{s.text}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs text-[#e8a55a] font-medium group-hover:gap-2 transition-all">
                      Aplicar <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Goal progress bars */}
        <div data-page-enter className="lg:col-span-3 bg-white rounded-xl p-6 border border-[#e6dfd8]">
          <h3 className="font-display text-xl text-[#141413] mb-5">Progresso das metas mensais</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Tempo de estudo", pct: 78, current: "186h", goal: "240h" },
              { label: "Flashcards revisados", pct: 64, current: "412", goal: "650" },
              { label: "Simulados feitos", pct: 90, current: "9", goal: "10" },
              { label: "Sequência de dias", pct: 100, current: "47", goal: "47" },
            ].map((g, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-[#3d3d3a] font-medium">{g.label}</span>
                  <span className="text-[#8e8b82]">{g.current}/{g.goal}</span>
                </div>
                <div className="h-2 bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    data-progress={g.pct}
                    className="h-full rounded-full bg-gradient-to-r from-[#cc785c] to-[#e8a55a]"
                    style={{ width: "0%" }}
                  />
                </div>
                <p className="text-[10px] text-[#6c6a64] mt-1.5">{g.pct}% concluído</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
