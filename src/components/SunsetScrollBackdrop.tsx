"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function SunsetScrollBackdrop() {
  const { scrollYProgress } = useScroll();

  // Sunset arc vertical travel + color shift from golden noon -> amber sunset -> warm dusk
  const orbY = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], ["-12%", "22%", "64%", "82%"]);
  const orbX = useTransform(scrollYProgress, [0, 0.5, 1], ["72%", "52%", "25%"]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.25, 1.05]);
  const sunsetBg = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [
      "radial-gradient(circle, rgba(245,199,126,0.16) 0%, rgba(232,155,60,0.08) 42%, rgba(9,9,11,0) 74%)",
      "radial-gradient(circle, rgba(232,155,60,0.20) 0%, rgba(217,104,54,0.10) 45%, rgba(9,9,11,0) 75%)",
      "radial-gradient(circle, rgba(214,88,63,0.18) 0%, rgba(138,48,74,0.09) 48%, rgba(9,9,11,0) 76%)",
      "radial-gradient(circle, rgba(232,155,60,0.15) 0%, rgba(88,28,62,0.08) 48%, rgba(9,9,11,0) 75%)",
    ]
  );

  const horizonGlow = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "linear-gradient(180deg, rgba(9,9,11,0) 65%, rgba(232,155,60,0.05) 100%)",
      "linear-gradient(180deg, rgba(9,9,11,0) 58%, rgba(214,88,63,0.07) 100%)",
      "linear-gradient(180deg, rgba(9,9,11,0) 62%, rgba(232,155,60,0.06) 100%)",
    ]
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{
          top: orbY,
          left: orbX,
          scale: orbScale,
          background: sunsetBg,
        }}
        className="absolute h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-3xl"
      />
      <motion.div style={{ background: horizonGlow }} className="absolute inset-0" />
    </div>
  );
}
