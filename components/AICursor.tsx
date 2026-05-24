"use client";

import { useEffect, useRef } from "react";

export function AICursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canUseCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canUseCursor) return;

    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let trailX = cursorX;
    let trailY = cursorY;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursorRef.current?.style.setProperty("--cursor-scale", event.target instanceof Element && event.target.closest("a,button,[role='button']") ? "1.9" : "1");
    };

    const animate = () => {
      trailX += (cursorX - trailX) * 0.16;
      trailY += (cursorY - trailY) * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`;
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      }

      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={trailRef} className="ai-cursor-trail" aria-hidden="true" />
      <div ref={cursorRef} className="ai-cursor-dot" aria-hidden="true" />
    </>
  );
}
