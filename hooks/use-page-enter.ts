"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

export function usePageEnter<T extends HTMLElement = HTMLDivElement>(
  selector = "[data-page-enter]",
  options: { translateY?: number; stagger?: number; duration?: number; delay?: number } = {},
) {
  const ref = useRef<T>(null);
  const { translateY = 24, stagger = 70, duration = 700, delay = 80 } = options;

  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll(selector);
    anime({
      targets: Array.from(targets),
      translateY: [translateY, 0],
      opacity: [0, 1],
      duration,
      delay: anime.stagger(stagger, { start: delay }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });
  }, [selector, translateY, stagger, duration, delay]);

  return ref;
}
