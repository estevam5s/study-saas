"use client";

import { useEffect, useRef, ReactNode } from "react";
import anime from "animejs";
import PageHeader from "@/components/app/PageHeader";

export default function PageShell({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll("[data-page-enter]");
    anime({
      targets: Array.from(targets),
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 700,
      delay: anime.stagger(70, { start: 80 }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} action={action} />
      <div>{children}</div>
    </div>
  );
}
