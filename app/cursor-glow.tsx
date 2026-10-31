"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glowElement = glowRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!glowElement || !canHover.matches) {
      return;
    }

    const glow = glowElement;
    let animationFrame = 0;
    let x = -200;
    let y = -200;

    function updateGlow() {
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      animationFrame = 0;
    }

    function handlePointerMove(event: PointerEvent) {
      x = event.clientX;
      y = event.clientY;

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateGlow);
      }

      glow.classList.add("is-visible");
    }

    function handlePointerLeave() {
      glow.classList.remove("is-visible");
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
