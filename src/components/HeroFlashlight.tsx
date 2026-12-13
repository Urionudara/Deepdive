import React, { useEffect, useRef, useState } from 'react';
import { HERO_IMAGE } from '../data/diveData';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export const HeroFlashlight: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const spotlightLayerRef = useRef<HTMLDivElement | null>(null);
  const beamHaloRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pointerActive, setPointerActive] = useState(false);

  // Smooth spring coordinates (pixels relative to hero container)
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const hasUserMoved = useRef(false);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const rect = heroEl.getBoundingClientRect();
    targetPos.current = { x: rect.width * 0.64, y: rect.height * 0.54 };
    currentPos.current = { x: rect.width * 0.64, y: rect.height * 0.54 };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let startTime = performance.now();

    const applyPosition = (x: number, y: number, radiusMultiplier: number) => {
      const innerR = Math.round(145 * radiusMultiplier);
      const midR = Math.round(285 * radiusMultiplier);
      const outerR = Math.round(440 * radiusMultiplier);

      const maskVal = `radial-gradient(circle ${outerR}px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) ${innerR}px, rgba(0,0,0,0.45) ${midR}px, rgba(0,0,0,0) ${outerR}px)`;

      if (spotlightLayerRef.current) {
        spotlightLayerRef.current.style.maskImage = maskVal;
        spotlightLayerRef.current.style.webkitMaskImage = maskVal;
      }

      if (beamHaloRef.current) {
        beamHaloRef.current.style.background = `radial-gradient(circle ${outerR + 80}px at ${x}px ${y}px, rgba(0, 153, 153, 0.22) 0%, rgba(10, 92, 117, 0.10) 45%, transparent 78%)`;
      }
    };

    const tick = (now: number) => {
      const box = heroEl.getBoundingClientRect();
      const elapsed = (now - startTime) * 0.001;

      // Ambient underwater torch sweep on mobile / before cursor moves
      if (!hasUserMoved.current && !prefersReducedMotion) {
        const cx = box.width * (0.52 + Math.sin(elapsed * 0.42) * 0.22);
        const cy = box.height * (0.50 + Math.cos(elapsed * 0.31) * 0.16);
        targetPos.current = { x: cx, y: cy };
      }

      const ease = prefersReducedMotion ? 1 : 0.12;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      const isNarrow = box.width < 768;
      applyPosition(currentPos.current.x, currentPos.current.y, isNarrow ? 0.72 : 1.04);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const box = heroEl.getBoundingClientRect();
      hasUserMoved.current = true;
      setPointerActive(true);
      targetPos.current = {
        x: e.clientX - box.left,
        y: e.clientY - box.top,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const box = heroEl.getBoundingClientRect();
      hasUserMoved.current = true;
      targetPos.current = {
        x: e.touches[0].clientX - box.left,
        y: e.touches[0].clientY - box.top,
      };
    };

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Bioluminescent drifting plankton particles
  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = heroEl.clientWidth);
    let height = (canvas.height = heroEl.clientHeight);

    const count = Math.min(48, Math.max(24, Math.floor(width / 32)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.28,
      alpha: 0.16 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      width = canvas.width = heroEl.clientWidth;
      height = canvas.height = heroEl.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const render = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const pulse = 0.7 + 0.3 * Math.sin(t * 0.002 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(166, 234, 240, ${p.alpha * pulse})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleScrollDescend = () => {
    const target = document.getElementById('explore-reefs');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative w-full min-h-[100svh] bg-[#010812] overflow-hidden select-none flex flex-col justify-between"
    >
      {/* Layer 1: Deep abyssal dark ocean backdrop (base visibility ~4% so darkness dominates) */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.06] scale-[1.02] filter saturate-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(10, 92, 117, 0.22) 0%, rgba(1, 8, 18, 0.94) 68%, #010812 100%)',
          }}
        />
      </div>

      {/* Layer 2: GPU-accelerated Diver Torch Spotlight Reveal */}
      <div
        ref={spotlightLayerRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{
          maskImage:
            'radial-gradient(circle 420px at 64% 54%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'radial-gradient(circle 420px at 64% 54%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 100%)',
        }}
      >
        <img
          src={HERO_IMAGE}
          alt="Sunlit coral reef formation and scuba diver illuminated beneath deep teal Great Barrier Reef waters"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-[1.02] brightness-105 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020C1B]/75 via-transparent to-[#020C1B]/45" />
      </div>

      {/* Layer 3: Subtle Dive Torch Beam Halo */}
      <div
        ref={beamHaloRef}
        className="absolute inset-0 pointer-events-none mix-blend-screen"
      />

      {/* Layer 4: Bioluminescent Drifting Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Layer 5: Scrim behind typography for guaranteed WCAG AA legibility */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#010812]/80 via-[#010812]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none bg-gradient-to-t from-[#020C1B] via-[#020C1B]/65 to-transparent" />

      {/* Top spacer for floating nav */}
      <div className="h-28 sm:h-32" aria-hidden="true" />

      {/* Main Hero Copy Grid */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 my-auto py-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#009999] mb-4">
            Cairns · Great Barrier Reef · Australia
          </p>
          <h1
            className="font-display font-bold text-[#F8F9FA] leading-[1.04] tracking-[-0.025em]"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)',
              textWrap: 'balance',
            }}
          >
            Discover the Unseen Wonders of the Deep
          </h1>
          <p className="mt-6 text-xs sm:text-sm text-[#F8F9FA]/60 tracking-wide">
            {pointerActive
              ? 'Move your beam across the abyss to reveal the outer reef.'
              : 'Move your cursor to sweep your dive torch across the reef.'}
          </p>
        </div>
      </div>

      {/* Bottom Editorial Row: Scroll Cue Center + Subheadline Right */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 pb-10 sm:pb-12 grid grid-cols-1 md:grid-cols-12 items-end gap-8">
        <div className="hidden md:block md:col-span-4" />

        {/* Bottom-Center Scroll Cue */}
        <div className="md:col-span-4 flex justify-center order-2 md:order-1">
          <button
            type="button"
            onClick={handleScrollDescend}
            className="group flex flex-col items-center gap-3 text-[#F8F9FA]/75 hover:text-[#F8F9FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999] rounded-lg px-3 py-1"
          >
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase">
              Scroll to Descend
            </span>
            <span className="relative block w-px h-10 bg-white/20 overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-[#009999] to-[#F8F9FA] animate-bounce" />
            </span>
          </button>
        </div>

        {/* Bottom-Right Editorial Subheadline */}
        <div className="md:col-span-4 md:text-right order-1 md:order-2">
          <p className="text-sm sm:text-base text-[#F8F9FA]/85 leading-relaxed max-w-sm md:ml-auto font-light">
            Experience world-class scuba diving adventures across Australia’s iconic Great Barrier Reef and beyond.
          </p>
        </div>
      </div>
    </section>
  );
};
