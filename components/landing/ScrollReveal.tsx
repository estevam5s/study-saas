"use client";

import { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-anime";

type Props = {
  children: ReactNode;
  className?: string;
  translateY?: number;
  stagger?: number;
  blur?: boolean;
  duration?: number;
  delay?: number;
  threshold?: number;
  as?: "div" | "section" | "article" | "li" | "span";
};

export default function ScrollReveal({
  children,
  className,
  translateY = 30,
  stagger = 80,
  blur = false,
  duration = 800,
  delay = 0,
  threshold = 0.15,
  as = "div",
}: Props) {
  const ref = useScrollReveal<HTMLDivElement>({
    translateY,
    stagger,
    blur,
    duration,
    delay,
    threshold,
  });
  const Tag = as as any;
  return (
    <Tag ref={ref} data-reveal-group className={className}>
      {children}
    </Tag>
  );
}
