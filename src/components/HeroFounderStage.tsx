"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { PointerEvent, useEffect, useState } from "react";

interface DanceStep {
  idx: number;
  flipX: boolean;
  hopY: number;
  stepX: number;
  tilt: number;
  squashY: number;
}

// Energetic 8-beat choreography with aligned sprites, real hops, side steps & mirror turns
const choreography: DanceStep[] = [
  { idx: 0, flipX: false, hopY: 0, stepX: -14, tilt: -2.2, squashY: 0.96 },
  { idx: 1, flipX: false, hopY: -16, stepX: 0, tilt: 1.8, squashY: 1.02 },
  { idx: 2, flipX: false, hopY: -4, stepX: 18, tilt: 3.0, squashY: 0.97 },
  { idx: 3, flipX: false, hopY: -20, stepX: 4, tilt: 0.5, squashY: 1.03 },
  { idx: 2, flipX: true, hopY: -4, stepX: -18, tilt: -3.0, squashY: 0.97 },
  { idx: 1, flipX: true, hopY: -16, stepX: -4, tilt: -1.8, squashY: 1.02 },
  { idx: 3, flipX: false, hopY: -18, stepX: 10, tilt: 2.0, squashY: 1.02 },
  { idx: 0, flipX: true, hopY: 0, stepX: -6, tilt: -1.2, squashY: 0.96 },
];

const sprites = [
  "/brand/abhinav-dance-1.webp",
  "/brand/abhinav-dance-2.webp",
  "/brand/abhinav-dance-3.webp",
  "/brand/abhinav-dance-4.webp",
];

export function HeroFounderStage() {
  const [beat, setBeat] = useState(0);
  const step = choreography[beat % choreography.length];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 160, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 160, damping: 20 });

  // Crisp rhythmic beat interval (270ms) with zero blurry fade
  useEffect(() => {
    const timer = setInterval(() => {
      setBeat((b) => (b + 1) % choreography.length);
    }, 270);
    return () => clearInterval(timer);
  }, []);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex w-full max-w-[400px] select-none flex-col items-center justify-center lg:ml-auto lg:mr-0 lg:translate-x-12 [perspective:1200px]"
    >
      {/* Overhead warm studio spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-[420px] w-[320px] -translate-x-1/2 opacity-45 blur-3xl"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 140deg, rgba(232,155,60,0.22) 180deg, rgba(245,199,126,0.12) 200deg, transparent 225deg)",
        }}
      />

      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative flex w-full flex-col items-center"
      >
        {/* Aligned full-body dancer with spring bounce + side-stepping */}
        <motion.div
          animate={{
            y: step.hopY,
            x: step.stepX,
            rotateZ: step.tilt,
            scaleY: step.squashY,
          }}
          transition={{
            type: "spring",
            stiffness: 340,
            damping: 20,
            mass: 0.7,
          }}
          className="relative z-20 flex h-[430px] w-[280px] origin-bottom items-end justify-center sm:h-[490px] sm:w-[310px]"
        >
          {sprites.map((src, idx) => {
            const active = step.idx === idx;
            return (
              <Image
                key={src}
                src={src}
                width={640}
                height={1100}
                priority={idx === 0}
                sizes="(max-width: 640px) 280px, 310px"
                alt={`Abhinav Singh dancing step ${idx + 1}`}
                style={{
                  transform: step.flipX ? "scaleX(-1)" : "scaleX(1)",
                }}
                className={`absolute bottom-0 h-full w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] ${
                  active ? "visible opacity-100" : "invisible opacity-0"
                }`}
              />
            );
          })}
        </motion.div>

        {/* 3D Perspective Dance Floor underneath sneakers */}
        <div className="pointer-events-none relative -mt-6 flex h-28 w-full max-w-[390px] items-center justify-center">
          <div
            aria-hidden="true"
            className="h-28 w-full rounded-full border border-[#E89B3C]/25 bg-gradient-to-b from-[#171512]/90 via-[#0E0D0D]/95 to-[#09090B]"
            style={{
              transform: "perspective(520px) rotateX(68deg)",
              backgroundImage:
                "radial-gradient(circle at 50% 45%, rgba(232,155,60,0.24), rgba(245,199,126,0.06) 55%, transparent 78%), linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 34px 34px, 34px 34px",
              boxShadow: "0 0 50px rgba(232,155,60,0.16), inset 0 0 28px rgba(232,155,60,0.14)",
            }}
          />

          {/* Dynamic foot shadow reacting to jump height */}
          <motion.div
            animate={{
              x: step.stepX,
              scale: step.hopY < -10 ? 0.8 : 1.05,
              opacity: step.hopY < -10 ? 0.45 : 0.78,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="absolute top-3 z-10 h-6 w-48 rounded-full bg-black/85 blur-md"
          />

          {/* Glossy floor reflection */}
          <div
            aria-hidden="true"
            className="absolute top-5 z-10 h-20 w-[260px] overflow-hidden opacity-20 blur-[1px]"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 90%)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 90%)",
            }}
          >
            {sprites.map((src, idx) => (
              <Image
                key={`ref-${src}`}
                src={src}
                width={640}
                height={1100}
                sizes="260px"
                alt=""
                style={{
                  transform: `${step.flipX ? "scaleX(-1)" : "scaleX(1)"} scaleY(-1)`,
                }}
                className={`absolute bottom-0 left-1/2 h-[420px] w-auto -translate-x-1/2 object-contain object-bottom ${
                  step.idx === idx ? "visible opacity-100" : "invisible opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
