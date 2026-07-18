"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

type RevealOptions = {
  translateY?: number;
  translateX?: number;
  opacity?: number;
  scale?: number;
  blur?: boolean;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  threshold?: number;
  once?: boolean;
};

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const {
    translateY = 30,
    translateX = 0,
    opacity = 0,
    scale = 1,
    blur = false,
    duration = 800,
    delay = 0,
    stagger = 80,
    ease = "cubicBezier(0.22,1,0.36,1)",
    threshold = 0.15,
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.hasAttribute("data-reveal-group")
      ? Array.from(el.querySelectorAll("[data-reveal-item]"))
      : [el];

    targets.forEach((t) => {
      const html = t as HTMLElement;
      html.style.opacity = String(opacity);
      if (blur) html.style.filter = "blur(10px)";
      if (scale !== 1) html.style.transform = `scale(${scale})`;
      else
        html.style.transform = `translateY(${translateY}px) translateX(${translateX}px) scale(1)`;
    });

    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!once || !played)) {
            played = true;
            anime({
              targets,
              translateY: 0,
              translateX: 0,
              scale: 1,
              opacity: [opacity, 1],
              duration,
              delay: anime.stagger(stagger, { start: delay }),
              easing: ease,
              begin: () => {
                if (blur) {
                  anime({
                    targets,
                    filter: ["blur(10px)", "blur(0px)"],
                    duration,
                    easing: ease,
                  });
                }
              },
            });
            if (once) observer.unobserve(entry.target);
          } else if (!once && !entry.isIntersecting && played) {
            played = false;
            targets.forEach((t) => {
              const html = t as HTMLElement;
              html.style.opacity = String(opacity);
              html.style.transform = `translateY(${translateY}px) translateX(${translateX}px)`;
            });
          }
        });
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [
    translateY,
    translateX,
    opacity,
    scale,
    blur,
    duration,
    delay,
    stagger,
    ease,
    threshold,
    once,
  ]);

  return ref;
}

export function useCountUp(
  target: number,
  options: { duration?: number; decimals?: number; start?: boolean; prefix?: string; suffix?: string } = {},
) {
  const { duration = 1800, decimals = 0, start = false, prefix = "", suffix = "" } = options;
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!start || !ref.current) return;
    const obj = { val: 0 };
    anime({
      targets: obj,
      val: target,
      duration,
      easing: "easeOutCubic",
      round: decimals === 0 ? 1 : Math.pow(10, decimals),
      update: () => {
        if (ref.current) {
          const v = decimals === 0 ? Math.round(obj.val) : obj.val.toFixed(decimals);
          ref.current.textContent = `${prefix}${Number(v).toLocaleString("pt-BR", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`;
        }
      },
    });
  }, [start, target, duration, decimals, prefix, suffix]);

  return ref;
}

export function useStaggerLoad<T extends HTMLElement = HTMLDivElement>(
  selector: string,
  options: { translateY?: number; duration?: number; delay?: number; stagger?: number; ease?: string } = {},
) {
  const ref = useRef<T>(null);
  const { translateY = 24, duration = 900, delay = 200, stagger = 90, ease = "easeOutExpo" } = options;

  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll(selector);
    anime({
      targets: Array.from(targets),
      translateY: [translateY, 0],
      opacity: [0, 1],
      duration,
      delay: anime.stagger(stagger, { start: delay }),
      easing: ease,
    });
  }, [selector, translateY, duration, delay, stagger, ease]);

  return ref;
}
