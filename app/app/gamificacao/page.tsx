"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Trophy, Flame, Star, Zap, Award, Medal, TrendingUp, Crown, Target } from "lucide-react";
import PageShell from "@/components/app/PageShell";

const levelData = { current: 28, xp: 8420, nextLevel: 10000, pct: 84 };

const leaderboard = [
  { rank: 1, name: "Carla M.", xp: 12480, avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop", you: false },
  { rank: 2, name: "Rafael L.", xp: 11200, avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop", you: false },
  { rank: 3, name: "Você", xp: 8420, avatar: "https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop", you: true },
  { rank: 4, name: "Bruno S.", xp: 7980, avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop", you: false },
  { rank: 5, name: "Ana P.", xp: 6540, avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop", you: false },
];

const achievements = [
  { icon: Flame, title: "Pegando fogo", desc: "30 dias de sequência", color: "#e8a55a", unlocked: true },
  { icon: Trophy, title: "Primeira vitória", desc: "Concluiu 1 simulado", color: "#cc785c", unlocked: true },
  { icon: Star, title: "Mestre dos flashcards", desc: "500 cartões revisados", color: "#5db8a6", unlocked: true },
  { icon: Zap, title: "Velocista", desc: "5 sessões em 1 dia", color: "#cc785c", unlocked: true },
  { icon: Crown, title: "Top 3", desc: "Alcançou o pódio semanal", color: "#e8a55a", unlocked: true },
  { icon: Award, title: "Maratonista", desc: "100h de estudo", color: "#5db8a6", unlocked: true },
  { icon: Medal, title: "Perfeccionista", desc: "100% em um simulado", color: "#cc785c", unlocked: false },
  { icon: Target, title: "Lenda", desc: "365 dias de sequência", color: "#e8a55a", unlocked: false },
];

const weeklyXP = [320, 480, 250, 600, 420, 780, 510];

export default function GamificacaoPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    anime({
      targets: root.querySelectorAll("[data-page-enter]"),
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 700,
      delay: anime.stagger(80, { start: 100 }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });
    anime({
      targets: root.querySelectorAll("[data-bar]"),
      scaleY: [0, 1],
      duration: 900,
      delay: anime.stagger(100, { start: 400 }),
      easing: "easeOutExpo",
    });
    root.querySelectorAll("[data-xp-bar]").forEach((b) => {
      const el = b as HTMLElement;
      anime({ targets: el, width: ["0%", `${levelData.pct}%`], duration: 1400, delay: 500, easing: "easeOutCubic" });
    });
  }, []);

  return (
    <PageShell title="Gamificação" subtitle="Níveis, sequência, ranking e pontos de experiência">
      <div ref={ref} className="space-y-6">
        {/* Level card */}
        <div data-page-enter className="rounded-2xl p-6 bg-gradient-to-br from-[#141413] to-[#1f1e1b] text-white relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#cc785c]/20 blur-3xl rounded-full" />
          <div className="relative grid sm:grid-cols-2 gap-6 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#cc785c] to-[#e8a55a] flex items-center justify-center shadow-lg">
                  <Crown className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wide">Nível atual</p>
                  <p className="font-display text-3xl">28</p>
                </div>
              </div>
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-white/60">{levelData.xp.toLocaleString("pt-BR")} XP</span>
                <span className="text-white/60">{levelData.nextLevel.toLocaleString("pt-BR")} XP</span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <div data-xp-bar className="h-full rounded-full bg-gradient-to-r from-[#cc785c] to-[#e8a55a]" style={{ width: "0%" }} />
              </div>
              <p className="text-xs text-white/50 mt-2">Faltam {(levelData.nextLevel - levelData.xp).toLocaleString("pt-BR")} XP para o nível 29</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Flame, label: "Sequência", value: "47" },
                { icon: Zap, label: "XP hoje", value: "+180" },
                { icon: Trophy, title: "Rank", label: "Semanal", value: "#3" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <Icon className="w-5 h-5 mx-auto mb-1.5 text-[#e8a55a]" />
                    <p className="font-display text-lg">{s.value}</p>
                    <p className="text-[10px] text-white/50">{s.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Weekly XP chart */}
          <div data-page-enter className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl text-[#141413]">XP por dia</h3>
              <span className="text-xs text-[#5db872] flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +22%</span>
            </div>
            <div className="flex items-end gap-3 h-40">
              {weeklyXP.map((xp, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[9px] text-[#8e8b82]">{xp}</span>
                  <div
                    data-bar
                    className="w-full rounded-t-md origin-bottom"
                    style={{ height: `${(xp / 800) * 100}%`, background: i === 5 ? "linear-gradient(180deg, #cc785c, #a9583e)" : "linear-gradient(180deg, #e8e0d2, #d4c8b4)" }}
                  />
                  <span className="text-[10px] text-[#8e8b82]">{["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <h3 className="font-display text-xl text-[#141413] mb-4">Ranking semanal</h3>
            <div className="space-y-2">
              {leaderboard.map((u) => (
                <div
                  key={u.rank}
                  className={`flex items-center gap-3 p-2.5 rounded-lg transition-colors ${
                    u.you ? "bg-[#cc785c]/8 border border-[#cc785c]/20" : "hover:bg-[#faf9f5]"
                  }`}
                >
                  <span className={`w-6 text-center font-display text-sm ${u.rank <= 3 ? "text-[#cc785c]" : "text-[#8e8b82]"}`}>
                    {u.rank}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-[#141413]">{u.name}{u.you && <span className="text-[#cc785c]"> (você)</span>}</p>
                    <p className="text-[10px] text-[#6c6a64]">{u.xp.toLocaleString("pt-BR")} XP</p>
                  </div>
                  {u.rank === 1 && <Crown className="w-4 h-4 text-[#e8a55a]" />}
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div data-page-enter className="lg:col-span-3 bg-white rounded-xl p-6 border border-[#e6dfd8]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl text-[#141413]">Conquistas</h3>
              <span className="text-xs text-[#6c6a64]">6 de 8 desbloqueadas</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {achievements.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div
                    key={i}
                    className={`rounded-xl p-5 border text-center transition-all hover:-translate-y-1 ${
                      a.unlocked
                        ? "bg-white border-[#e6dfd8] hover:shadow-md"
                        : "bg-[#f5f0e8] border-[#ebe6df] opacity-50"
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-3"
                      style={{ backgroundColor: a.unlocked ? `${a.color}15` : "#d4c8b420" }}
                    >
                      <Icon className="w-6 h-6" style={{ color: a.unlocked ? a.color : "#8e8b82" }} />
                    </div>
                    <p className="text-sm font-semibold text-[#141413]">{a.title}</p>
                    <p className="text-[10px] text-[#6c6a64] mt-1">{a.desc}</p>
                    {!a.unlocked && <p className="text-[9px] text-[#8e8b82] mt-2 uppercase tracking-wide">Bloqueada</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
