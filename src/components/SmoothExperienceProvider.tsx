"use client";

import Lenis from "lenis";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SunsetScrollBackdrop } from "./SunsetScrollBackdrop";

export function SmoothExperienceProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Follow-Text Cursor (always gently tracks on desktop, highlights on interactive elements)
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothX = useSpring(cursorX, { stiffness: 360, damping: 30, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 360, damping: 30, mass: 0.45 });
  const [cursorLabel, setCursorLabel] = useState<string>("EXPLORE");
  const [hasMoved, setHasMoved] = useState(false);
  const [isActiveTarget, setIsActiveTarget] = useState(false);
  const [pointerFine, setPointerFine] = useState(false);

  // Pour Scroll via Lenis inertia
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.072,
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setPointerFine(fine);
    if (!fine) return;

    const handleMove = (e: PointerEvent) => {
      setHasMoved(true);
      cursorX.set(e.clientX + 18);
      cursorY.set(e.clientY + 18);
      const target = (e.target as HTMLElement | null)?.closest("[data-follow-text]") as HTMLElement | null;
      const label = target?.getAttribute("data-follow-text");
      if (label) {
        setCursorLabel(label);
        setIsActiveTarget(true);
      } else {
        setCursorLabel("SCROLL");
        setIsActiveTarget(false);
      }
    };

    const handleLeave = () => setHasMoved(false);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Sunset Scroll Background Wash */}
      <SunsetScrollBackdrop />

      {/* Top Sunset Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#F5C77E] via-[#E89B3C] to-[#D6583F]"
      />

      {/* Follow-Text Cursor Pill */}
      {pointerFine && hasMoved ? (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          animate={{ scale: isActiveTarget ? 1.06 : 0.92, opacity: isActiveTarget ? 1 : 0.72 }}
          transition={{ duration: 0.15 }}
          className={`pointer-events-none fixed left-0 top-0 z-[70] rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold tracking-wider shadow-2xl backdrop-blur-md ${
            isActiveTarget
              ? "border border-[#E89B3C] bg-[#141318]/95 text-[#F5C77E]"
              : "border border-white/15 bg-[#09090B]/80 text-[#A1A1AA]"
          }`}
        >
          {cursorLabel}
        </motion.div>
      ) : null}

      {/* Silk Page Transition */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </>
  );
}
