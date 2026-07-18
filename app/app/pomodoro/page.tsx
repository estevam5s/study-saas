"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Play, Pause, RotateCcw, Coffee, Brain, SkipForward, Settings } from "lucide-react";
import PageShell from "@/components/app/PageShell";

const modes = [
  { id: "foco", label: "Foco", icon: Brain, duration: 25 * 60, color: "#cc785c" },
  { id: "pausa", label: "Pausa curta", icon: Coffee, duration: 5 * 60, color: "#5db8a6" },
  { id: "pausa-longa", label: "Pausa longa", icon: Coffee, duration: 15 * 60, color: "#e8a55a" },
];

const sessions = [
  { subj: "Direito Const.", date: "Hoje · 14:20", duration: "25min", mode: "Foco" },
  { subj: "Português", date: "Hoje · 13:30", duration: "25min", mode: "Foco" },
  { subj: "Matemática", date: "Hoje · 10:15", duration: "50min", mode: "Foco duplo" },
  { subj: "Revisão", date: "Ontem · 19:00", duration: "25min", mode: "Foco" },
  { subj: "História", date: "Ontem · 16:30", duration: "25min", mode: "Foco" },
];

export default function PomodoroPage() {
  const [mode, setMode] = useState(modes[0]);
  const [timeLeft, setTimeLeft] = useState(mode.duration);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(4);
  const [subject, setSubject] = useState("Direito Const.");
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          setCycles((c) => Math.max(0, c - 1));
          return mode.duration;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, mode]);

  useEffect(() => {
    setTimeLeft(mode.duration);
    setRunning(false);
  }, [mode]);

  useEffect(() => {
    if (!circleRef.current) return;
    const circumference = 2 * Math.PI * 130;
    const progress = 1 - timeLeft / mode.duration;
    anime({
      targets: circleRef.current,
      strokeDashoffset: [circumference - (circumference * (1 - (timeLeft + 1) / mode.duration)), circumference - circumference * progress],
      duration: 900,
      easing: "linear",
    });
  }, [timeLeft, mode.duration]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = 1 - timeLeft / mode.duration;
  const circumference = 2 * Math.PI * 130;

  return (
    <PageShell
      title="Pomodoro"
      subtitle="Ciclos de foco integrados ao seu histórico de estudos"
      action={
        <button className="h-10 px-4 bg-white border border-[#e6dfd8] text-sm text-[#6c6a64] rounded-lg flex items-center gap-2 hover:bg-[#f5f0e8]">
          <Settings className="w-4 h-4" /> Configurar
        </button>
      }
    >
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Timer */}
        <div data-page-enter className="lg:col-span-2 bg-white rounded-2xl border border-[#e6dfd8] p-8 flex flex-col items-center">
          {/* Mode tabs */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#f5f0e8] rounded-full mb-8">
            {modes.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m)}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-all flex items-center gap-1.5 ${
                    mode.id === m.id ? "text-white" : "text-[#6c6a64] hover:text-[#141413]"
                  }`}
                  style={mode.id === m.id ? { backgroundColor: m.color } : {}}
                >
                  <Icon className="w-3.5 h-3.5" /> {m.label}
                </button>
              );
            })}
          </div>

          {/* Circular timer */}
          <div className="relative w-72 h-72 my-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 280 280">
              <circle cx="140" cy="140" r="130" fill="none" stroke="#f5f0e8" strokeWidth="12" />
              <circle
                ref={circleRef}
                cx="140"
                cy="140"
                r="130"
                fill="none"
                stroke={mode.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - circumference * progress}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-6xl text-[#141413] tracking-tight tabular-nums">
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </span>
              <span className="text-sm text-[#8e8b82] mt-2">{mode.label}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={() => setRunning(!running)}
              className="w-16 h-16 rounded-full text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg"
              style={{ backgroundColor: mode.color }}
            >
              {running ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
            </button>
            <button
              onClick={() => { setTimeLeft(mode.duration); setRunning(false); }}
              className="w-12 h-12 rounded-full bg-[#f5f0e8] text-[#6c6a64] flex items-center justify-center hover:bg-[#ebe6df] transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              onClick={() => { setTimeLeft(0); setRunning(false); }}
              className="w-12 h-12 rounded-full bg-[#f5f0e8] text-[#6c6a64] flex items-center justify-center hover:bg-[#ebe6df] transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Subject selector */}
          <div className="mt-6 w-full max-w-xs">
            <label className="text-xs text-[#8e8b82] uppercase tracking-wide font-medium mb-2 block">Estudando agora</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full h-10 px-3 bg-[#faf9f5] border border-[#e6dfd8] rounded-lg text-sm text-[#141413] outline-none focus:border-[#cc785c]/50"
            >
              {["Direito Const.", "Português", "Matemática", "História", "Geografia", "Direito Penal"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          <div data-page-enter className="bg-white rounded-xl border border-[#e6dfd8] p-6">
            <h3 className="font-display text-lg text-[#141413] mb-4">Ciclos de hoje</h3>
            <div className="flex gap-2 mb-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-3 rounded-full ${i < 4 - cycles ? "bg-[#cc785c]" : "bg-[#f5f0e8]"}`}
                />
              ))}
            </div>
            <p className="text-xs text-[#6c6a64]">
              {4 - cycles} de 4 ciclos concluídos · {cycles} restantes para pausa longa
            </p>
          </div>

          <div data-page-enter className="bg-white rounded-xl border border-[#e6dfd8] p-6">
            <h3 className="font-display text-lg text-[#141413] mb-4">Sessões recentes</h3>
            <div className="space-y-2">
              {sessions.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#faf9f5] transition-colors">
                  <div>
                    <p className="text-xs font-semibold text-[#141413]">{s.subj}</p>
                    <p className="text-[10px] text-[#6c6a64]">{s.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#cc785c] font-medium">{s.duration}</p>
                    <p className="text-[10px] text-[#8e8b82]">{s.mode}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
