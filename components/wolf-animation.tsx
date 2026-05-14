"use client";

/**
 * Cinematic wolf hero animation.
 *
 * Sequence (~1.8s):
 *   T=0.0s  wordmark fades in
 *   T=0.4s  running wolf slides in from right
 *   T=0.9s  strike — scale punch + three claw marks fade-in
 *   T=1.1s  running wolf body fades out, head logo scales in (eyes glow)
 *   T=1.5s  CTAs fade in (staggered)
 *
 * Plays once per session (sessionStorage). Skipped entirely when the user
 * has ``prefers-reduced-motion: reduce`` set — static head + CTAs render
 * immediately in that case.
 */
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "primal_hero_played";

export function WolfAnimation({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"initial" | "running" | "strike" | "static">(
    "initial",
  );

  useEffect(() => {
    // First-paint guard: SSR can't read sessionStorage, so we render the
    // static layout on the server and only fire the animation on the
    // client if it hasn't played this session yet.
    const played =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "true";

    if (reduced || played) {
      const tStatic = window.setTimeout(() => setPhase("static"), 0);
      return () => window.clearTimeout(tStatic);
    }

    const t1 = window.setTimeout(() => setPhase("running"), 50);
    const t2 = window.setTimeout(() => setPhase("strike"), 900);
    const t3 = window.setTimeout(() => {
      setPhase("static");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // sessionStorage can be unavailable (private mode in some browsers).
        // Swallowing is fine — the animation will simply replay next visit.
      }
    }, 1500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [reduced]);

  const animationActive = phase !== "static" && !reduced;
  const runningVisible = phase === "running";
  const headVisible = phase === "static" || phase === "strike";
  const clawsVisible = phase === "strike";

  return (
    <div className="relative w-full">
      {/* Wolf stage — fixed aspect, lives above the hero copy */}
      <div className="relative mx-auto mb-6 aspect-square w-40 sm:w-52 md:w-64">
        {/* Static head — always rendered but transitioned in/out */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: headVisible ? 1 : 0,
            scale: phase === "static" ? 1 : 0.92,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          aria-hidden={!headVisible}
        >
          <Image
            src="/wolf-head.png"
            alt="PRIMAL wolf"
            fill
            priority
            sizes="(max-width: 640px) 160px, (max-width: 768px) 208px, 256px"
            className="object-contain"
          />
        </motion.div>

        {/* Running wolf — only mounted while the entrance plays */}
        {animationActive && (
          <motion.div
            className="absolute inset-0"
            initial={{ x: "120%", opacity: 0 }}
            animate={{
              x: runningVisible ? "0%" : "0%",
              opacity: runningVisible ? 1 : phase === "strike" ? 0 : 0,
              scale: phase === "strike" ? [1, 1.05, 1] : 1,
            }}
            transition={{
              x: { duration: 0.5, ease: "easeOut" },
              opacity: { duration: 0.3, ease: "easeOut" },
              scale: { duration: 0.2, times: [0, 0.5, 1] },
            }}
            aria-hidden
          >
            <Image
              src="/wolf-running.png"
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 160px, (max-width: 768px) 208px, 256px"
              className="object-contain"
            />
          </motion.div>
        )}

        {/* Claw-marks — three diagonal slashes in oxblood, fade in at strike */}
        {animationActive && (
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            aria-hidden
          >
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M ${30 + i * 12} 30 L ${40 + i * 12} 80`}
                stroke="var(--color-oxblood)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{
                  opacity: clawsVisible ? [0, 1, 1, 0] : 0,
                  pathLength: clawsVisible ? 1 : 0,
                }}
                transition={{
                  delay: clawsVisible ? i * 0.05 : 0,
                  duration: 0.5,
                  times: [0, 0.2, 0.8, 1],
                  ease: "easeOut",
                }}
              />
            ))}
          </svg>
        )}
      </div>

      {/* Hero copy + CTAs — fades in once the animation lands (or immediately
       *  under reduced-motion / replay). */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{
          opacity: phase === "static" || reduced ? 1 : 0,
          y: phase === "static" || reduced ? 0 : 8,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
