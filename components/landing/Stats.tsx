"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal, useCountUp } from "@/hooks/use-anime";
import { Users, Clock, BookOpen, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: 250000, suffix: "+", label: "Estudantes ativos" },
  { icon: Clock, value: 4.2, suffix: "M h", label: "Tempo estudado", decimals: 1 },
  { icon: BookOpen, value: 18, suffix: "M+", label: "Flashcards gerados" },
  { icon: TrendingUp, value: 87, suffix: "%", label: "Melhoram desempenho" },
];

export default function Stats() {
  const ref = useScrollReveal<HTMLDivElement>({ translateY: 40, stagger: 120, blur: true });
  const triggerRef = useRef<HTMLDivElement>(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStartCount(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-[#f5f0e8]" ref={triggerRef}>
      <div ref={ref} data-reveal-group className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} data-reveal-item className="text-center">
                <Icon className="w-6 h-6 text-[#cc785c] mx-auto mb-3" strokeWidth={1.5} />
                <div className="font-display text-4xl lg:text-5xl text-[#141413] tracking-tight">
                  <Counter
                    target={stat.value}
                    decimals={stat.decimals ?? 0}
                    start={startCount}
                  />
                  {stat.suffix}
                </div>
                <p className="text-sm text-[#6c6a64] mt-1.5">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Counter({
  target,
  decimals,
  start,
}: {
  target: number;
  decimals: number;
  start: boolean;
}) {
  const ref = useCountUp(target, { decimals, start });
  return <span ref={ref}>0</span>;
}
