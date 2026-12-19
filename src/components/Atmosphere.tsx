import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

type Tone = 'olive' | 'rose' | 'ochre' | 'pearl';

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swaySpeed: number;
  tone: Tone;
  kind: 'petal' | 'sparkle';
}

interface RibbonPoint {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

interface MagicParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  life: number;
  maxLife: number;
  tone: Tone;
  kind: 'petal' | 'sparkle' | 'pearl';
}

interface BloomRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  tone: 'rose' | 'olive';
}

function getToneRgb(tone: Tone, isDark: boolean): string {
  if (isDark) {
    switch (tone) {
      case 'olive':
        return '168, 192, 118';
      case 'rose':
        return '226, 174, 166';
      case 'ochre':
        return '234, 200, 146';
      case 'pearl':
        return '251, 245, 236';
    }
  }
  switch (tone) {
    case 'olive':
      return '95, 108, 59';
    case 'rose':
      return '194, 132, 124';
    case 'ochre':
      return '186, 138, 82';
    case 'pearl':
      return '242, 232, 218';
  }
}

function drawPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  rgb: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.85, -size * 0.55, size * 0.8, size * 0.55, 0, size);
  ctx.bezierCurveTo(-size * 0.8, size * 0.55, -size * 0.85, -size * 0.55, 0, -size);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, -size, 0, size);
  grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
  grad.addColorStop(1, `rgba(${rgb}, ${alpha * 0.38})`);
  ctx.fillStyle = grad;
  ctx.fill();

  // Delicate center vein line for an organic botanical touch
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.65);
  ctx.quadraticCurveTo(size * 0.1, 0, 0, size * 0.72);
  ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.55})`;
  ctx.lineWidth = Math.max(0.6, size * 0.09);
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  rgb: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  const inner = size * 0.24;
  for (let i = 0; i < 4; i++) {
    const outerA = (i * Math.PI) / 2;
    const innerA = outerA + Math.PI / 4;
    const ox = Math.cos(outerA) * size;
    const oy = Math.sin(outerA) * size;
    const ix = Math.cos(innerA) * inner;
    const iy = Math.sin(innerA) * inner;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  ctx.fill();
  ctx.restore();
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
  const glowX = useSpring(cursorX, { stiffness: 135, damping: 24, mass: 0.45 });
  const glowY = useSpring(cursorY, { stiffness: 135, damping: 24, mass: 0.45 });
  const ringX = useSpring(cursorX, { stiffness: 220, damping: 22, mass: 0.32 });
  const ringY = useSpring(cursorY, { stiffness: 220, damping: 22, mass: 0.32 });

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!bgCanvas || !fxCanvas) return;
    const bgCtx = bgCanvas.getContext('2d');
    const fxCtx = fxCanvas.getContext('2d');
    if (!bgCtx || !fxCtx) return;

    let rafId = 0;
    let time = 0;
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

    const tones: Tone[] = ['rose', 'olive', 'ochre', 'rose', 'olive'];
    const bgCount = Math.min(34, Math.max(18, Math.floor((w * h) / 42000)));
    const floaters: FloatingPetal[] = Array.from({ length: bgCount }, (_, i) => {
      const isSparkle = i % 3 === 0;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: isSparkle ? (Math.random() - 0.5) * 0.14 : 0.24 + Math.random() * 0.32,
        size: isSparkle ? 4.5 + Math.random() * 4.5 : 7 + Math.random() * 7.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.015,
        tone: isSparkle ? (i % 2 === 0 ? 'ochre' : 'rose') : tones[i % tones.length],
        kind: isSparkle ? 'sparkle' : 'petal',
      };
    });

    const ribbon: RibbonPoint[] = [];
    const magic: MagicParticle[] = [];
    const blooms: BloomRing[] = [];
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

      // Push silky ribbon point
      if (speed > 2) {
        ribbon.push({ x: clientX, y: clientY, age: 0, maxAge: 28 });
        if (ribbon.length > 34) ribbon.shift();
      }

      // Emit delicate pearls, 4-point sparkles, and tiny petals along the cursor motion
      if (speed > 3) {
        const spawnCount = Math.min(3, Math.max(1, Math.floor(speed / 14)));
        for (let i = 0; i < spawnCount; i++) {
          const r = Math.random();
          const kind: MagicParticle['kind'] = r < 0.36 ? 'sparkle' : r < 0.66 ? 'petal' : 'pearl';
          const palette: Tone[] = kind === 'pearl' ? ['pearl', 'rose', 'ochre'] : ['rose', 'olive', 'ochre'];
          magic.push({
            x: clientX + (Math.random() - 0.5) * 16,
            y: clientY + (Math.random() - 0.5) * 16,
            vx: -dx * 0.045 + (Math.random() - 0.5) * 1.15,
            vy: -dy * 0.045 + (kind === 'petal' ? 0.35 : -0.2) + (Math.random() - 0.5) * 0.9,
            size: kind === 'sparkle' ? 5 + Math.random() * 5 : kind === 'petal' ? 5.5 + Math.random() * 5 : 2.2 + Math.random() * 2.6,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.08,
            life: 0,
            maxLife: 42 + Math.random() * 28,
            tone: palette[Math.floor(Math.random() * palette.length)],
            kind,
          });
        }
        if (magic.length > 88) magic.splice(0, magic.length - 88);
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
      blooms.push({ x: e.clientX, y: e.clientY, r: 10, maxR: 118, alpha: 0.65, tone: 'rose' });
      blooms.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 72, alpha: 0.55, tone: 'olive' });
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const spd = 1.4 + Math.random() * 2.2;
        const kind: MagicParticle['kind'] = i % 3 === 0 ? 'petal' : i % 3 === 1 ? 'sparkle' : 'pearl';
        const palette: Tone[] = ['rose', 'olive', 'ochre', 'pearl'];
        magic.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          size: kind === 'sparkle' ? 6 + Math.random() * 5.5 : kind === 'petal' ? 6.5 + Math.random() * 5 : 2.5 + Math.random() * 2.5,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1,
          life: 0,
          maxLife: 46 + Math.random() * 24,
          tone: palette[i % palette.length],
          kind,
        });
      }
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true, capture: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('click', onClick, true);

    const draw = () => {
      time += 1;
      bgCtx.clearRect(0, 0, w, h);
      fxCtx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains('dark');

      // Background floating botanical petals & gentle twinkling sparkles reacting softly like a breeze
      for (const f of floaters) {
        f.swayPhase += f.swaySpeed;
        f.angle += f.spin;
        f.x += f.vx + Math.sin(f.swayPhase) * (f.kind === 'petal' ? 0.45 : 0.12);
        f.y += f.vy;

        if (mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 1) {
            const push = (1 - dist / radius) * (f.kind === 'petal' ? 1.65 : 0.55);
            f.x += (dx / dist) * push;
            f.y += (dy / dist) * push;
            f.angle += 0.025 * (1 - dist / radius);
          }
        }

        if (f.x < -28) f.x = w + 28;
        if (f.x > w + 28) f.x = -28;
        if (f.y < -28) f.y = h + 28;
        if (f.y > h + 28) f.y = -28;

        const rgb = getToneRgb(f.tone, isDark);
        if (f.kind === 'petal') {
          drawPetal(bgCtx, f.x, f.y, f.size, f.angle, rgb, isDark ? 0.34 : 0.38);
        } else {
          const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(f.swayPhase * 2.1 + time * 0.02));
          drawSparkle(bgCtx, f.x, f.y, f.size, f.angle, rgb, isDark ? twinkle * 0.65 : twinkle * 0.55);
        }
      }

      // Soft watercolor radial glow under cursor
      if (mouse.active) {
        const g = fxCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 130);
        g.addColorStop(0, `rgba(${getToneRgb('rose', isDark)}, ${isDark ? 0.16 : 0.16})`);
        g.addColorStop(0.5, `rgba(${getToneRgb('olive', isDark)}, ${isDark ? 0.1 : 0.08})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        fxCtx.fillStyle = g;
        fxCtx.beginPath();
        fxCtx.arc(mouse.x, mouse.y, 130, 0, Math.PI * 2);
        fxCtx.fill();
      }

      // Silky tapered Pen-Tool / Watercolor brush ribbon trailing the mouse
      for (let i = ribbon.length - 1; i >= 0; i--) {
        ribbon[i].age += 1;
        if (ribbon[i].age >= ribbon[i].maxAge) {
          ribbon.splice(i, 1);
        }
      }

      if (ribbon.length >= 3) {
        fxCtx.lineCap = 'round';
        fxCtx.lineJoin = 'round';
        for (let i = 1; i < ribbon.length - 1; i++) {
          const p0 = ribbon[i - 1];
          const p1 = ribbon[i];
          const p2 = ribbon[i + 1];
          const mx1 = (p0.x + p1.x) / 2;
          const my1 = (p0.y + p1.y) / 2;
          const mx2 = (p1.x + p2.x) / 2;
          const my2 = (p1.y + p2.y) / 2;

          const t = i / ribbon.length;
          const life = 1 - p1.age / p1.maxAge;
          const alpha = life * t * (isDark ? 0.52 : 0.44);
          const width = Math.max(0.8, t * life * 9.5);
          const color = i % 2 === 0 ? getToneRgb('rose', isDark) : getToneRgb('ochre', isDark);

          fxCtx.beginPath();
          fxCtx.moveTo(mx1, my1);
          fxCtx.quadraticCurveTo(p1.x, p1.y, mx2, my2);
          fxCtx.strokeStyle = `rgba(${color}, ${alpha})`;
          fxCtx.lineWidth = width;
          fxCtx.stroke();
        }
      }

      // Foreground trailing petals, twinkling 4-point sparkles, and soft pearls
      for (let i = magic.length - 1; i >= 0; i--) {
        const m = magic[i];
        m.life += 1;
        if (m.life >= m.maxLife) {
          magic.splice(i, 1);
          continue;
        }
        m.x += m.vx;
        m.y += m.vy;
        m.vx *= 0.95;
        m.vy *= 0.95;
        m.angle += m.spin;

        const progress = m.life / m.maxLife;
        const alpha = (1 - progress) * (isDark ? 0.85 : 0.78);
        const scale = 1 - progress * 0.35;
        const rgb = getToneRgb(m.tone, isDark);

        if (m.kind === 'petal') {
          drawPetal(fxCtx, m.x, m.y, m.size * scale, m.angle, rgb, alpha * 0.82);
        } else if (m.kind === 'sparkle') {
          const pulse = 0.75 + 0.25 * Math.sin(m.life * 0.3);
          drawSparkle(fxCtx, m.x, m.y, m.size * scale * pulse, m.angle, rgb, alpha);
        } else {
          fxCtx.beginPath();
          fxCtx.arc(m.x, m.y, Math.max(1, m.size * scale), 0, Math.PI * 2);
          fxCtx.fillStyle = `rgba(${rgb}, ${alpha * 0.9})`;
          fxCtx.fill();
        }
      }

      // Soft blooming ripple halos on click
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.r += 2.6;
        b.alpha *= 0.94;
        if (b.r >= b.maxR || b.alpha <= 0.02) {
          blooms.splice(i, 1);
          continue;
        }
        fxCtx.beginPath();
        fxCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        fxCtx.strokeStyle = `rgba(${getToneRgb(b.tone, isDark)}, ${b.alpha})`;
        fxCtx.lineWidth = 1.6;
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
              background: 'radial-gradient(circle at 40% 40%, rgba(95, 108, 59, 0.3), transparent 68%)',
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
              background: 'radial-gradient(circle at 55% 50%, rgba(194, 132, 124, 0.24), transparent 66%)',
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
              background: 'radial-gradient(circle at 50% 50%, rgba(186, 138, 82, 0.22), transparent 70%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ x: glowX, y: glowY }}
          animate={{ opacity: cursorVisible ? 1 : 0 }}
          transition={{ duration: 0.32 }}
          className="absolute -left-[220px] -top-[220px] h-[440px] w-[440px] rounded-full blur-[56px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(194, 132, 124, 0.28) 0%, rgba(95, 108, 59, 0.16) 45%, transparent 72%)',
            }}
          />
        </motion.div>

        <canvas ref={bgCanvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Foreground interactive FX canvas (z-[85]): watercolor ribbon, petals, sparkles & click bloom */}
      <canvas
        ref={fxCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
      />

      {/* Delicate magnetic cursor dot + soft ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c2847c]"
        style={{ x: cursorX, y: cursorY }}
        animate={{ opacity: cursorVisible ? 1 : 0, scale: cursorActive ? 0.35 : 1 }}
        transition={{ duration: 0.16 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c2847c]/85"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: cursorVisible ? 0.92 : 0,
          width: cursorActive ? 58 : 38,
          height: cursorActive ? 58 : 38,
          backgroundColor: cursorActive ? 'rgba(194, 132, 124, 0.16)' : 'rgba(194, 132, 124, 0)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}
