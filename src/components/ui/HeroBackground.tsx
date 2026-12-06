"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function HeroBackground() {
  const shouldReduceMotion = useReducedMotion();
  const patternId = useId();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
      {/* 1. Deep radial ambient gradient glow from top-center */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.12, 0.98, 1],
                opacity: [0.35, 0.55, 0.38, 0.35],
                x: ["-50%", "-48%", "-52%", "-50%"],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "radial-gradient(circle at center, rgb(var(--color-accent) / 0.18) 0%, rgb(var(--color-accent) / 0.05) 45%, transparent 70%)",
        }}
        className="absolute top-0 left-1/2 w-[700px] h-[500px] sm:w-[900px] sm:h-[600px] -translate-y-1/3 blur-3xl rounded-full"
      />

      {/* 2. Secondary subtle ambient glow on the right (complementing the code card) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [0.95, 1.1, 0.95],
                opacity: [0.25, 0.45, 0.25],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        style={{
          background:
            "radial-gradient(circle at center, rgb(var(--color-accent) / 0.12) 0%, transparent 65%)",
        }}
        className="absolute top-1/3 right-[-10%] w-[500px] h-[500px] blur-3xl rounded-full"
      />

      {/* 3. Subtle Technical Grid Pattern with mask fade */}
      <svg
        className="absolute inset-0 w-full h-full stroke-surface-border/60 [mask-image:radial-gradient(ellipse_at_center_top,black_30%,transparent_80%)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width={48}
            height={48}
            patternUnits="userSpaceOnUse"
            patternContentUnits="userSpaceOnUse"
          >
            <path d="M.5 48V.5H48" fill="none" strokeWidth="1" strokeDasharray="3 3" />
            {/* Small intersection dot */}
            <circle cx="0.5" cy="0.5" r="1" className="fill-accent/30" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
      </svg>

      {/* 4. Subtle Floating Digital Particles */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 overflow-hidden">
          {[
            { top: "18%", left: "15%", delay: 0, duration: 6, size: 2 },
            { top: "35%", left: "28%", delay: 2, duration: 8, size: 2.5 },
            { top: "60%", left: "12%", delay: 1, duration: 7, size: 2 },
            { top: "25%", left: "75%", delay: 3, duration: 9, size: 3 },
            { top: "70%", left: "80%", delay: 1.5, duration: 7.5, size: 2 },
            { top: "45%", left: "92%", delay: 2.5, duration: 8.5, size: 2.5 },
          ].map((pt, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-accent"
              style={{
                top: pt.top,
                left: pt.left,
                width: pt.size,
                height: pt.size,
                boxShadow: "0 0 8px rgb(var(--color-accent) / 0.8)",
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.2, 0.75, 0.2],
              }}
              transition={{
                duration: pt.duration,
                repeat: Infinity,
                delay: pt.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* 5. Bottom border fade for seamless transition into next section */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
