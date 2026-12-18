import { motion, useReducedMotion } from 'framer-motion';

/**
 * Animated paper-plane flight trail inspired by editorial Webflow showcases,
 * tailored to Ganna's warm olive & cream palette.
 */
export function HeroFlightPath({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M8 94 C62 96, 86 38, 152 46 C206 52, 224 88, 286 24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        strokeOpacity="0.45"
        initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.g
        initial={prefersReduced ? { x: 286, y: 24, opacity: 1 } : { x: 8, y: 94, opacity: 0 }}
        animate={
          prefersReduced
            ? { x: 286, y: 24, opacity: 1 }
            : {
                x: [8, 86, 152, 224, 286],
                y: [94, 48, 46, 62, 24],
                rotate: [-16, -24, 12, -26, -34],
                opacity: [0, 1, 1, 1, 1],
              }
        }
        transition={{ duration: 2.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M-12 2 L14 -8 L2 10 L-1 2 Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <path d="M-1 2 L14 -8" stroke="var(--ground)" strokeWidth="1" strokeOpacity="0.7" />
      </motion.g>
      <motion.circle
        cx="152"
        cy="46"
        r="3.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.55"
        animate={prefersReduced ? undefined : { scale: [1, 1.45, 1], opacity: [0.45, 0.9, 0.45] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/**
 * Custom animated geometric spot illustration for card corner:
 * Research & Product Strategy (orbiting insights & magnifying sweep)
 */
export function ResearchSpotArt({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true" className={className}>
      {/* Background quarter arc */}
      <path d="M140 120 L140 18 A102 102 0 0 0 38 120 Z" fill="var(--accent-soft)" />
      <motion.circle
        cx="94"
        cy="78"
        r="36"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        strokeOpacity="0.55"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '94px', originY: '78px' }}
      />
      {/* Magnifying circle */}
      <motion.g
        animate={prefersReduced ? undefined : { x: [0, 4, -2, 0], y: [0, -4, 3, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="88" cy="70" r="18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M101 83 L116 98" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="83" cy="66" r="4" fill="var(--accent)" fillOpacity="0.7" />
      </motion.g>
      {/* Floating insight dots */}
      <motion.circle
        cx="46"
        cy="42"
        r="4"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeOpacity="0.5"
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="118"
        cy="32"
        r="5"
        fill="var(--accent)"
        fillOpacity="0.75"
        animate={prefersReduced ? undefined : { scale: [1, 1.25, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
    </svg>
  );
}

/**
 * Custom animated geometric spot illustration:
 * Flows, Wireframes & Prototypes (connected blocks & animated bezier path)
 */
export function FlowsSpotArt({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true" className={className}>
      <rect x="26" y="42" width="96" height="68" rx="12" fill="var(--accent-soft)" />
      {/* Mini wireframe card 1 */}
      <motion.g
        animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="18" y="34" width="44" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        <rect x="25" y="42" width="18" height="4" rx="2" fill="var(--accent)" />
        <rect x="25" y="50" width="28" height="3" rx="1.5" fill="var(--ink)" fillOpacity="0.25" />
      </motion.g>
      {/* Mini wireframe card 2 */}
      <motion.g
        animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <rect x="74" y="64" width="52" height="34" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        <circle cx="86" cy="76" r="5" fill="var(--accent)" fillOpacity="0.8" />
        <rect x="96" y="74" width="22" height="3.5" rx="1.75" fill="var(--ink)" fillOpacity="0.32" />
        <rect x="81" y="86" width="36" height="3.5" rx="1.75" fill="var(--ink)" fillOpacity="0.18" />
      </motion.g>
      {/* Flowing connector bezier */}
      <motion.path
        d="M62 49 C78 49, 64 81, 74 81"
        stroke="var(--ink)"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
        animate={prefersReduced ? undefined : { strokeDashoffset: [0, -16] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        cx="96"
        cy="30"
        r="7"
        stroke="var(--accent)"
        strokeWidth="1.5"
        animate={prefersReduced ? undefined : { scale: [1, 1.18, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/**
 * Custom animated geometric spot illustration:
 * UI & Design Systems (rotating dial arc & modular tokens)
 */
export function SystemSpotArt({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true" className={className}>
      {/* Background rounded wedge */}
      <circle cx="96" cy="84" r="44" fill="var(--accent-soft)" />
      {/* Animated rotating pie / dial arc */}
      <motion.g
        style={{ originX: '96px', originY: '84px' }}
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="96" cy="84" r="30" stroke="var(--ink)" strokeWidth="2.4" strokeDasharray="118 72" />
        <circle cx="96" cy="54" r="4.5" fill="var(--accent)" />
      </motion.g>
      {/* Floating color swatches / UI tiles */}
      <motion.rect
        x="24"
        y="46"
        width="26"
        height="26"
        rx="6"
        fill="var(--accent)"
        animate={prefersReduced ? undefined : { rotate: [-4, 4, -4], y: [0, -4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '37px', originY: '59px' }}
      />
      <motion.rect
        x="42"
        y="78"
        width="22"
        height="22"
        rx="6"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="1.6"
        animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
      <motion.circle
        cx="96"
        cy="84"
        r="10"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/**
 * Custom animated geometric spot illustration:
 * Prototyping & Usability Testing (sweeping clock hand + ripple ring)
 */
export function PrototypeSpotArt({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true" className={className}>
      <path d="M140 120 A90 90 0 0 0 50 30 L140 30 Z" fill="var(--accent-soft)" fillOpacity="0.85" />
      <circle cx="92" cy="76" r="30" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
      <circle cx="92" cy="76" r="24" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 5" strokeOpacity="0.4" />
      {/* Clock / timer hand */}
      <motion.line
        x1="92"
        y1="76"
        x2="92"
        y2="56"
        stroke="var(--accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        style={{ originX: '92px', originY: '76px' }}
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      <circle cx="92" cy="76" r="3.5" fill="var(--ink)" />
      {/* Tap ripple dot */}
      <motion.circle
        cx="38"
        cy="80"
        r="12"
        stroke="var(--accent)"
        strokeWidth="1.6"
        animate={prefersReduced ? undefined : { scale: [0.6, 1.5], opacity: [0.8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        style={{ originX: '38px', originY: '80px' }}
      />
      <circle cx="38" cy="80" r="4.5" fill="var(--accent)" />
    </svg>
  );
}
