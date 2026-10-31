"use client";

import { useEffect, useRef, useState } from "react";

type AchievementStat = {
  value: number;
  suffix: string;
  label: string;
};

const stats: AchievementStat[] = [
  { value: 10, suffix: "+", label: "Clients served" },
  { value: 15, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "M+", label: "Social media views" },
];

function AnimatedStat({ value, suffix, label }: AchievementStat) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const statRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stat = statRef.current;
    if (!stat) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      setCount(value);
      setHasStarted(true);
    };

    if (prefersReducedMotion) {
      finish();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted) return;

        setHasStarted(true);
        const startTime = performance.now();
        const duration = 1400;

        const animate = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(easedProgress * value));

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(value);
          }
        };

        requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(stat);
    return () => observer.disconnect();
  }, [hasStarted, value]);

  return (
    <article className="achievement-card" ref={statRef}>
      <strong>{count}{suffix}</strong>
      <span>{label}</span>
    </article>
  );
}

export default function AchievementStats() {
  return (
    <div className="achievements-grid">
      {stats.map((stat) => (
        <AnimatedStat key={stat.label} {...stat} />
      ))}
    </div>
  );
}
