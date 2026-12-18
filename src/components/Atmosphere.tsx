import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 'olive' | 'ochre';
}

interface TrailOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  hue: 'olive' | 'ochre';
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

export function Atmosphere() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 75, damping: 24 });
  const smoothNormY = useSpring(normY, { stiffness: 75, damping: 24 });

  const blob1X = useTransform(smoothNormX, [-0.5, 0.5], [-60, 60]);
  const blob1Y = useTransform(smoothNormY, [-0.5, 0.5], [-46, 46]);
  const blob2X = useTransform(smoothNormX, [-0.5, 0.5], [64, -64]);
  const blob2Y = useTransform(smoothNormY, [-0.5, 0.5], [48, -48]);
  const blob3X = useTransform(smoothNormX, [-0.5, 0.5], [-42, 42]);
  const blob3Y = useTransform(smoothNormY, [-0.5, 0.5], [52, -52]);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const glowX = useSpring(cursorX, { stiffness: 140, damping: 24, mass: 0.45 });
  const glowY = useSpring(cursorY, { stiffness: 140, damping: 24, mass: 0.45 });
  const ringX = useSpring(cursorX, { stiffness: 240, damping: 22, mass: 0.3 });
  const ringY = useSpring(cursorY, { stiffness: 240, damping: 22, mass: 0.3 });

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!bgCanvas || !fxCanvas) return;
    const bgCtx = bgCanvas.getContext('2d');
    const fxCtx = fxCanvas.getContext('2d');
    if (!bgCtx || !fxCtx) return;

    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [bgCanvas, fxCanvas]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      }
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(72, Math.max(40, Math.floor((w * h) / 18000)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: 2.1 + Math.random() * 2.5,
      hue: i % 3 === 0 ? 'ochre' : 'olive',
    }));

    const trail: TrailOrb[] = [];
    const ripples: Ripple[] = [];
    const mouse = { x: -999, y: -999, prevX: -999, prevY: -999, active: false };

    const handleCoords = (clientX: number, clientY: number, target: EventTarget | null) => {
      cursorX.set(clientX);
      cursorY.set(clientY);
      normX.set(clientX / Math.max(1, window.innerWidth) - 0.5);
      normY.set(clientY / Math.max(1, window.innerHeight) - 0.5);
      setCursorVisible(true);

      const el = target instanceof HTMLElement ? target : null;
      setCursorActive(Boolean(el?.closest('a, button, [role="button"], input, textarea')));

      const dx = mouse.prevX > -500 ? clientX - mouse.prevX : 0;
      const dy = mouse.prevY > -500 ? clientY - mouse.prevY : 0;
      const speed = Math.hypot(dx, dy);

      if (speed > 1) {
        const spawnCount = Math.min(5, Math.max(1, Math.ceil(speed / 10)));
        for (let i = 0; i < spawnCount; i++) {
          trail.push({
            x: clientX + (Math.random() - 0.5) * 14,
            y: clientY + (Math.random() - 0.5) * 14,
            vx: -dx * 0.06 + (Math.random() - 0.5) * 1.2,
            vy: -dy * 0.06 + (Math.random() - 0.5) * 1.2,
            life: 0,
            maxLife: 34 + Math.random() * 24,
            r: 3.2 + Math.random() * 4.2,
            hue: Math.random() > 0.35 ? 'olive' : 'ochre',
          });
        }
        if (trail.length > 96) trail.splice(0, trail.length - 96);
      }

      mouse.x = clientX;
      mouse.y = clientY;
      mouse.prevX = clientX;
      mouse.prevY = clientY;
      mouse.active = true;
    };

    const onMouseMove = (e: MouseEvent) => handleCoords(e.clientX, e.clientY, e.target);
    const onPointerMove = (e: PointerEvent) => handleCoords(e.clientX, e.clientY, e.target);

    const onLeave = () => {
      mouse.active = false;
      setCursorVisible(false);
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 138, alpha: 0.78 });
      ripples.push({ x: e.clientX, y: e.clientY, r: 2, maxR: 88, alpha: 0.56 });
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.2;
        const spd = 1.8 + Math.random() * 2.4;
        trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 0,
          maxLife: 42 + Math.random() * 20,
          r: 2.8 + Math.random() * 3.4,
          hue: i % 2 === 0 ? 'olive' : 'ochre',
        });
      }
    };

    // Listen to both pointermove & mousemove for maximum iframe/browser compatibility
    document.addEventListener('mousemove', onMouseMove, { passive: true, capture: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('click', onClick, true);

    const draw = () => {
      bgCtx.clearRect(0, 0, w, h);
      fxCtx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains('dark');
      const olive = isDark ? '176, 202, 118' : '95, 108, 59';
      const ochre = isDark ? '240, 198, 132' : '154, 106, 50';

      // Background drifting constellation mesh + magnetic lines to mouse
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        if (p.y < -12) p.y = h + 12;
        if (p.y > h + 12) p.y = -12;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          const radius = 230;
          if (dist < radius && dist > 1) {
            const force = (1 - dist / radius) * 1.15;
            if (dist < 68) {
              p.x -= (dx / dist) * force * 2.2;
              p.y -= (dy / dist) * force * 2.2;
            } else {
              p.x += (dx / dist) * force * 0.7;
              p.y += (dy / dist) * force * 0.7;
            }
            bgCtx.beginPath();
            bgCtx.moveTo(p.x, p.y);
            bgCtx.lineTo(mouse.x, mouse.y);
            const alpha = (1 - dist / radius) * (isDark ? 0.56 : 0.48);
            bgCtx.strokeStyle = `rgba(${p.hue === 'ochre' ? ochre : olive}, ${alpha})`;
            bgCtx.lineWidth = 1.3;
            bgCtx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 152;
          if (dist < maxDist) {
            bgCtx.beginPath();
            bgCtx.moveTo(p.x, p.y);
            bgCtx.lineTo(q.x, q.y);
            const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.3 : 0.24);
            bgCtx.strokeStyle = `rgba(${olive}, ${lineAlpha})`;
            bgCtx.lineWidth = 1;
            bgCtx.stroke();
          }
        }

        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(${p.hue === 'ochre' ? ochre : olive}, ${isDark ? 0.72 : 0.62})`;
        bgCtx.fill();
      }

      // Foreground cursor trail orbs & soft glow ring
      if (mouse.active) {
        const g = fxCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
        g.addColorStop(0, `rgba(${olive}, ${isDark ? 0.16 : 0.14})`);
        g.addColorStop(0.55, `rgba(${ochre}, ${isDark ? 0.08 : 0.06})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        fxCtx.fillStyle = g;
        fxCtx.beginPath();
        fxCtx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        fxCtx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const orb = trail[i];
        orb.life += 1;
        if (orb.life >= orb.maxLife) {
          trail.splice(i, 1);
          continue;
        }
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.vx *= 0.94;
        orb.vy *= 0.94;

        const progress = orb.life / orb.maxLife;
        const alpha = (1 - progress) * (isDark ? 0.78 : 0.65);
        const size = Math.max(1, orb.r * (1 - progress * 0.55));
        fxCtx.beginPath();
        fxCtx.arc(orb.x, orb.y, size, 0, Math.PI * 2);
        fxCtx.fillStyle = `rgba(${orb.hue === 'ochre' ? ochre : olive}, ${alpha})`;
        fxCtx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.4;
        rp.alpha *= 0.935;
        if (rp.r >= rp.maxR || rp.alpha <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        fxCtx.beginPath();
        fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        fxCtx.strokeStyle = `rgba(${olive}, ${rp.alpha})`;
        fxCtx.lineWidth = 1.8;
        fxCtx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', onMouseMove, true);
      document.removeEventListener('pointermove', onPointerMove, true);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('click', onClick, true);
    };
  }, [cursorX, cursorY, normX, normY]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="arch-grid absolute inset-0 opacity-80" />
        <div className="paper-grain absolute inset-0" />

        <motion.div
          style={{ x: blob1X, y: blob1Y }}
          className="absolute -top-[18vmax] -left-[12vmax] h-[54vmax] w-[54vmax]"
        >
          <div
            className="animate-blob-1 h-full w-full rounded-full blur-[78px]"
            style={{
              background: 'radial-gradient(circle at 40% 40%, rgba(95, 108, 59, 0.34), transparent 68%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ x: blob2X, y: blob2Y }}
          className="absolute top-[22vh] -right-[16vmax] h-[50vmax] w-[50vmax]"
        >
          <div
            className="animate-blob-2 h-full w-full rounded-full blur-[82px]"
            style={{
              background: 'radial-gradient(circle at 55% 50%, rgba(154, 106, 50, 0.25), transparent 66%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ x: blob3X, y: blob3Y }}
          className="absolute -bottom-[18vmax] left-[22vw] h-[46vmax] w-[46vmax]"
        >
          <div
            className="animate-blob-3 h-full w-full rounded-full blur-[76px]"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(95, 108, 59, 0.28), transparent 70%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ x: glowX, y: glowY }}
          animate={{ opacity: cursorVisible ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute -left-[220px] -top-[220px] h-[440px] w-[440px] rounded-full blur-[50px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(95, 108, 59, 0.36) 0%, rgba(154, 106, 50, 0.18) 45%, transparent 72%)',
            }}
          />
        </motion.div>

        <canvas ref={bgCanvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Foreground interactive FX canvas (z-[85]): trail orbs, glow & click ripples ALWAYS visible */}
      <canvas
        ref={fxCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
      />

      {/* Custom magnetic cursor dot + ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]"
        style={{ x: cursorX, y: cursorY }}
        animate={{ opacity: cursorVisible ? 1 : 0, scale: cursorActive ? 0.35 : 1 }}
        transition={{ duration: 0.16 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent)]/80"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: cursorVisible ? 0.92 : 0,
          width: cursorActive ? 60 : 40,
          height: cursorActive ? 60 : 40,
          backgroundColor: cursorActive ? 'rgba(95, 108, 59, 0.16)' : 'rgba(95, 108, 59, 0)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}
