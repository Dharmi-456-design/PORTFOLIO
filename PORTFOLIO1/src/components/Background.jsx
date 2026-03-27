import React, { useMemo, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────────────────
   Abstract Particles & Dots  –  3 sub-systems:
   1. Distorted Dot Grid  (CSS + subtle parallax warp)
   2. Flowing Particles   (upward drift, mix of white & cyan)
   3. Circle Cascades     (ripple rings that spawn & expand)
───────────────────────────────────────────────────────────────────────────── */

// ── System 2: flowing particles ──────────────────────────────────────────────
const useParticles = () =>
  useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      size:    Math.random() * 2.5 + 0.5,
      x:       Math.random() * 100,   // % left
      startY:  Math.random() * 100,   // % top (start pos)
      dur:     Math.random() * 22 + 16,
      delay:  -(Math.random() * 22),
      par:     Math.random() * 20 + 5,
      cyan:    i % 5 === 0,           // every 5th gets cyan glow
    }))
  , []);

// ── System 3: circle cascades ────────────────────────────────────────────────
const CASCADE_RINGS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  cx: Math.random() * 85 + 7.5,   // % left
  cy: Math.random() * 80 + 10,    // % top
  maxR: Math.random() * 160 + 80, // final radius px
  dur:  Math.random() * 6  + 5,
  del:  Math.random() * -10,
  cyan: i % 3 === 0,
}));

const Background = () => {
  /* mouse spring */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 22, damping: 32 });
  const smoothY = useSpring(mouseY, { stiffness: 22, damping: 32 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth  - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  const particles = useParticles();

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#02020a]">

      {/* ── Very subtle ambient bokeh for depth ── */}
      <div className="absolute inset-0 blur-[140px]">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 600, height: 400,
            background: 'rgba(90,15,190, 0.22)',
            left: '55%', top: '-5%',
            x: useTransform(smoothX, v => v * 30),
            y: useTransform(smoothY, v => v * 30),
          }}
          animate={{ x: [0, 40, -20, 0], scale: [1, 1.07, 0.96, 1] }}
          transition={{ duration: 55, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 400, height: 400,
            background: 'rgba(0,140,160, 0.10)',
            left: '-5%', top: '40%',
            x: useTransform(smoothX, v => v * 22),
            y: useTransform(smoothY, v => v * 22),
          }}
          animate={{ y: [0, -30, 15, 0], scale: [1, 1.05, 0.98, 1] }}
          transition={{ duration: 65, repeat: Infinity, ease: 'easeInOut', delay: -20 }}
        />
      </div>

      {/* ══ SYSTEM 1 — Distorted Dot Grid ═══════════════════════════════ */}
      {/* Base grid */}
      <motion.div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          x: useTransform(smoothX, v => v * 12),
          y: useTransform(smoothY, v => v * 12),
        }}
      />
      {/* Second offset grid (creates depth / distortion feel) */}
      <motion.div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,255,220,0.9) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          backgroundPosition: '24px 24px',
          x: useTransform(smoothX, v => v * 24),
          y: useTransform(smoothY, v => v * 24),
        }}
      />

      {/* ══ SYSTEM 2 — Flowing Particles ════════════════════════════════ */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width:  p.size,
              height: p.size,
              left:   `${p.x}%`,
              top:    `${p.startY}%`,
              background: p.cyan ? 'rgba(0,255,210,0.9)' : 'rgba(255,255,255,0.85)',
              boxShadow:  p.cyan ? '0 0 8px rgba(0,255,200,0.7)' : 'none',
              x: useTransform(smoothX, v => v * p.par),
              y: useTransform(smoothY, v => v * p.par),
              willChange: 'transform',
            }}
            animate={{
              y:       [0, -(140 + Math.random() * 80), 0],
              opacity: [0, 0.6, 0],
              scale:   [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* ══ SYSTEM 3 — Circle Cascades (expanding rings) ════════════════ */}
      <div className="absolute inset-0">
        {CASCADE_RINGS.map((ring) => (
          <motion.div
            key={ring.id}
            className="absolute rounded-full"
            style={{
              left: `${ring.cx}%`,
              top:  `${ring.cy}%`,
              translateX: '-50%',
              translateY: '-50%',
              border: `1px solid ${ring.cyan ? 'rgba(0,255,210,0.5)' : 'rgba(255,255,255,0.25)'}`,
              boxShadow: ring.cyan ? '0 0 6px rgba(0,255,200,0.2)' : 'none',
              x: useTransform(smoothX, v => v * 10),
              y: useTransform(smoothY, v => v * 10),
            }}
            animate={{
              width:   [0, ring.maxR * 2],
              height:  [0, ring.maxR * 2],
              opacity: [0.7, 0],
            }}
            transition={{
              duration: ring.dur,
              repeat: Infinity,
              ease: 'easeOut',
              delay: ring.del,
            }}
          />
        ))}
      </div>

      {/* ── Vignette ──────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(0,0,0,0.75) 100%)' }}
      />

      {/* ── Film grain ────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default Background;
