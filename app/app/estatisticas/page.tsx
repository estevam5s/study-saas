"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Clock, Target, TrendingUp, Brain, CheckCircle2, BookOpen } from "lucide-react";
import PageShell from "@/components/app/PageShell";

const kpis = [
  { label: "Tempo total", value: "186h", sub: "este mês", icon: Clock, color: "#cc785c" },
  { label: "Taxa de revisão", value: "94%", sub: "cartões revisados", icon: Brain, color: "#5db8a6" },
  { label: "Meta cumprida", value: "82%", sub: "semana atual", icon: Target, color: "#e8a55a" },
  { label: "Taxa de acerto", value: "78.4%", sub: "média simulados", icon: CheckCircle2, color: "#cc785c" },
];

const subjects = [
  { name: "Direito Const.", score: 88, color: "#cc785c" },
  { name: "Português", score: 92, color: "#5db8a6" },
  { name: "Matemática", score: 64, color: "#e8a55a" },
  { name: "História", score: 76, color: "#a9583e" },
  { name: "Geografia", score: 71, color: "#5db8a6" },
  { name: "Direito Penal", score: 58, color: "#c64545" },
];

const monthlyTrend = [62, 65, 68, 64, 72, 75, 78, 76, 80, 82, 79, 84];
const focusData = [
  { hour: "06h", pct: 20 },
  { hour: "08h", pct: 65 },
  { hour: "10h", pct: 85 },
  { hour: "12h", pct: 40 },
  { hour: "14h", pct: 75 },
  { hour: "16h", pct: 55 },
  { hour: "18h", pct: 60 },
  { hour: "20h", pct: 90 },
  { hour: "22h", pct: 30 },
];

export default function EstatisticasPage() {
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
      delay: anime.stagger(60, { start: 400 }),
      easing: "easeOutExpo",
    });
    root.querySelectorAll("[data-progress]").forEach((p) => {
      const el = p as HTMLElement;
      const target = el.dataset.progress || "0";
      anime({ targets: el, width: ["0%", `${target}%`], duration: 1200, delay: 500, easing: "easeOutCubic" });
    });
  }, []);

  return (
    <PageShell title="Estatísticas" subtitle="Análise completa do seu desempenho de estudos">
      <div ref={ref} className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} data-page-enter className="bg-white rounded-xl p-5 border border-[#e6dfd8] group hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110" style={{ backgroundColor: `${k.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: k.color }} strokeWidth={1.5} />
                </div>
                <p className="font-display text-3xl text-[#141413]">{k.value}</p>
                <p className="text-xs text-[#6c6a64] mt-0.5">{k.label}</p>
                <p className="text-[10px] text-[#8e8b82]">{k.sub}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Monthly trend */}
          <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display text-xl text-[#141413]">Evolução mensal</h3>
                <p className="text-xs text-[#8e8b82] mt-0.5">Taxa de acerto em 12 meses</p>
              </div>
              <span className="text-xs text-[#5db872] flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +22pts</span>
            </div>
            <div className="flex items-end gap-2 h-44">
              {monthlyTrend.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    data-bar
                    className="w-full rounded-t-md origin-bottom"
                    style={{ height: `${v}%`, background: "linear-gradient(180deg, #e8e0d2, #d4c8b4)" }}
                  />
                  <span className="text-[8px] text-[#8e8b82]">{["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Focus heatmap by hour */}
          <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display text-xl text-[#141413]">Horários de pico</h3>
                <p className="text-xs text-[#8e8b82] mt-0.5">Quando você estuda mais</p>
              </div>
              <Clock className="w-4 h-4 text-[#cc785c]" />
            </div>
            <div className="space-y-2">
              {focusData.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[10px] text-[#8e8b82] w-8">{f.hour}</span>
                  <div className="flex-1 h-5 bg-[#f5f0e8] rounded-md overflow-hidden">
                    <div
                      data-progress={f.pct}
                      className="h-full rounded-md bg-gradient-to-r from-[#cc785c] to-[#e8a55a]"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <span className="text-[10px] text-[#6c6a64] w-8 text-right">{f.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subject performance */}
          <div data-page-enter className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display text-xl text-[#141413]">Desempenho por matéria</h3>
                <p className="text-xs text-[#8e8b82] mt-0.5">Score médio ponderado por tempo estudado</p>
              </div>
              <BookOpen className="w-4 h-4 text-[#cc785c]" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {subjects.map((s, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#3d3d3a] font-medium">{s.name}</span>
                    <span className="text-[#8e8b82]">{s.score}/100</span>
                  </div>
                  <div className="h-2.5 bg-[#f5f0e8] rounded-full overflow-hidden">
                    <div
                      data-progress={s.score}
                      className="h-full rounded-full transition-all"
                      style={{ width: "0%", backgroundColor: s.color }}
                    />
                  </div>
                  <p className="text-[10px] text-[#6c6a64] mt-1.5">
                    {s.score >= 80 ? "Excelente" : s.score >= 70 ? "Bom" : s.score >= 60 ? "Regular" : "Precisa atenção"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
