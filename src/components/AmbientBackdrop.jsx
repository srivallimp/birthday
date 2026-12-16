import { motion, useReducedMotion } from 'framer-motion';

const BASE_PARTICLES = [
  { id: 'sp-1', kind: 'sparkle', top: '9%', left: '5%', size: 17, duration: 9.5, delay: 0, driftY: -24, driftX: 12, opacity: 0.56 },
  { id: 'ht-1', kind: 'heart', top: '20%', left: '93%', size: 15, duration: 11, delay: 0.8, driftY: -26, driftX: -14, opacity: 0.28 },
  { id: 'pt-1', kind: 'petal', top: '31%', left: '4%', size: 16, duration: 12.5, delay: 0.4, driftY: 34, driftX: 18, rotate: 48, opacity: 0.4 },
  { id: 'sp-2', kind: 'sparkle', top: '46%', left: '94%', size: 14, duration: 8.5, delay: 1.6, driftY: -22, driftX: -10, opacity: 0.5 },
  { id: 'ht-2', kind: 'heart', top: '63%', left: '6%', size: 13, duration: 12, delay: 0.5, driftY: -24, driftX: 12, opacity: 0.24 },
  { id: 'pt-2', kind: 'petal', top: '74%', left: '91%', size: 15, duration: 13.5, delay: 1.4, driftY: 30, driftX: -16, rotate: -42, opacity: 0.36 },
  { id: 'sp-3', kind: 'sparkle', top: '86%', left: '9%', size: 16, duration: 10.5, delay: 2.1, driftY: -20, driftX: 8, opacity: 0.48 },
  { id: 'mt-1', kind: 'mote', top: '15%', left: '84%', size: 8, duration: 9.5, delay: 0.2, driftY: -18, driftX: -10, opacity: 0.42 },
  { id: 'mt-2', kind: 'mote', top: '54%', left: '11%', size: 7, duration: 11.5, delay: 1.1, driftY: -20, driftX: 11, opacity: 0.36 },
  { id: 'sp-4', kind: 'sparkle', top: '88%', left: '87%', size: 15, duration: 9, delay: 0.9, driftY: -24, driftX: -9, opacity: 0.48 },
];

const THEME_EXTRAS = {
  celebration: [
    { id: 'cel-1', kind: 'sparkle', top: '14%', left: '15%', size: 14, duration: 7.5, delay: 0.3, driftY: -22, driftX: 10, opacity: 0.6 },
    { id: 'cel-2', kind: 'heart', top: '37%', left: '89%', size: 16, duration: 9.5, delay: 0.7, driftY: -28, driftX: -12, opacity: 0.32 },
    { id: 'cel-3', kind: 'sparkle', top: '68%', left: '86%', size: 18, duration: 8, delay: 1.2, driftY: -24, driftX: -8, opacity: 0.56 },
    { id: 'cel-4', kind: 'mote', top: '26%', left: '11%', size: 9, duration: 8.5, delay: 1.5, driftY: -22, driftX: 14, opacity: 0.45 },
  ],
  butterflies: [
    { id: 'bf-1', kind: 'butterfly', top: '18%', left: '11%', size: 22, duration: 11, delay: 0.2, driftY: -26, driftX: 24, rotate: 14, opacity: 0.44 },
    { id: 'bf-2', kind: 'butterfly', top: '58%', left: '87%', size: 20, duration: 12.5, delay: 1.0, driftY: -30, driftX: -26, rotate: -16, opacity: 0.4 },
    { id: 'bf-3', kind: 'petal', top: '42%', left: '90%', size: 14, duration: 11.5, delay: 0.6, driftY: 28, driftX: -14, rotate: -35, opacity: 0.38 },
    { id: 'bf-4', kind: 'butterfly', top: '80%', left: '12%', size: 18, duration: 10.5, delay: 1.8, driftY: -22, driftX: 20, rotate: 12, opacity: 0.38 },
  ],
  roses: [
    { id: 'rs-1', kind: 'petal', top: '15%', left: '14%', size: 17, duration: 10.5, delay: 0.3, driftY: 36, driftX: 16, rotate: 52, opacity: 0.42 },
    { id: 'rs-2', kind: 'heart', top: '40%', left: '88%', size: 15, duration: 10, delay: 0.9, driftY: -26, driftX: -12, opacity: 0.32 },
    { id: 'rs-3', kind: 'petal', top: '66%', left: '10%', size: 15, duration: 12, delay: 1.4, driftY: 32, driftX: 14, rotate: -48, opacity: 0.38 },
    { id: 'rs-4', kind: 'sparkle', top: '28%', left: '88%', size: 15, duration: 8.5, delay: 0.5, driftY: -18, driftX: -8, opacity: 0.54 },
  ],
  starlight: [
    { id: 'st-1', kind: 'sparkle', top: '16%', left: '14%', size: 19, duration: 7.2, delay: 0.1, driftY: -20, driftX: 8, opacity: 0.65 },
    { id: 'st-2', kind: 'sparkle', top: '34%', left: '88%', size: 16, duration: 8, delay: 0.8, driftY: -24, driftX: -10, opacity: 0.58 },
    { id: 'st-3', kind: 'petal', top: '55%', left: '9%', size: 15, duration: 11, delay: 1.1, driftY: 34, driftX: 18, rotate: 45, opacity: 0.38 },
    { id: 'st-4', kind: 'sparkle', top: '75%', left: '86%', size: 18, duration: 7.8, delay: 1.5, driftY: -22, driftX: -10, opacity: 0.6 },
  ],
  finale: [
    { id: 'fn-1', kind: 'sparkle', top: '14%', left: '13%', size: 19, duration: 7.5, delay: 0.2, driftY: -26, driftX: 10, opacity: 0.64 },
    { id: 'fn-2', kind: 'butterfly', top: '28%', left: '89%', size: 22, duration: 11.5, delay: 0.6, driftY: -28, driftX: -24, rotate: -14, opacity: 0.42 },
    { id: 'fn-3', kind: 'heart', top: '50%', left: '8%', size: 16, duration: 10, delay: 1.0, driftY: -28, driftX: 12, opacity: 0.34 },
    { id: 'fn-4', kind: 'petal', top: '68%', left: '88%', size: 16, duration: 12, delay: 1.4, driftY: 34, driftX: -18, rotate: -40, opacity: 0.42 },
    { id: 'fn-5', kind: 'sparkle', top: '81%', left: '15%', size: 17, duration: 8.5, delay: 1.8, driftY: -24, driftX: 10, opacity: 0.58 },
  ],
};

function SparkleGlyph({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1.2L14 9.2L22 11.2L14 13.2L12 21.2L10 13.2L2 11.2L10 9.2L12 1.2Z"
        fill="#C5A06A"
      />
    </svg>
  );
}

function HeartGlyph({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.4C12 20.4 3.5 14.9 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.9 4 11.3 4.9 12 6.2C12.7 4.9 14.1 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 14.9 12 20.4 12 20.4Z"
        fill="#A83258"
      />
    </svg>
  );
}

function PetalGlyph({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C16.2 5.2 19 9.8 18.2 14.8C17.6 18.4 15.2 21 12 22C8.8 21 6.4 18.4 5.8 14.8C5 9.8 7.8 5.2 12 2Z"
        fill="#D59AAE"
      />
      <path
        d="M12 4.5C12.6 9.5 12.6 14.5 12 19.5"
        stroke="#C5A06A"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ButterflyGlyph({ size, reduceMotion }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      animate={reduceMotion ? {} : { scaleX: [1, 0.58, 1] }}
      transition={
        reduceMotion
          ? {}
          : { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <path
        d="M14 11.5C11.4 6 5.2 3.2 2.8 6.4C0.8 9.2 3.6 14.2 9.4 14.2C6 15.4 4.2 18.8 6.6 20.8C8.8 22.6 12.4 19.2 14 15.2Z"
        fill="#A83258"
        fillOpacity="0.72"
      />
      <path
        d="M14 11.5C16.6 6 22.8 3.2 25.2 6.4C27.2 9.2 24.4 14.2 18.6 14.2C22 15.4 23.8 18.8 21.4 20.8C19.2 22.6 15.6 19.2 14 15.2Z"
        fill="#D59AAE"
        fillOpacity="0.88"
      />
      <ellipse cx="14" cy="12.8" rx="1.1" ry="4.4" fill="#7B1E3A" />
    </motion.svg>
  );
}

function MoteGlyph({ size }) {
  return (
    <span
      className="block rounded-full bg-champagne-gold/75"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        boxShadow: '0 0 12px rgba(197, 160, 106, 0.55)',
      }}
    />
  );
}

export default function AmbientBackdrop({ theme = 'celebration' }) {
  const shouldReduceMotion = useReducedMotion();
  const extras = THEME_EXTRAS[theme] || THEME_EXTRAS.celebration;
  const items = [...BASE_PARTICLES, ...extras];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Slowly breathing ambient light orbs in Dusty Pink & Champagne Gold */}
      <motion.div
        className="absolute -top-36 -left-36 h-[28rem] w-[28rem] rounded-full border border-champagne-gold/20"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 221, 228, 0.65) 0%, rgba(213, 154, 174, 0.16) 45%, rgba(244, 221, 228, 0) 72%)',
        }}
        animate={
          shouldReduceMotion
            ? {}
            : { x: [0, 24, 0], y: [0, 18, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute -right-40 -bottom-40 h-[34rem] w-[34rem] rounded-full border border-champagne-gold/20"
        style={{
          background:
            'radial-gradient(circle, rgba(213, 154, 174, 0.34) 0%, rgba(197, 160, 106, 0.1) 48%, rgba(213, 154, 174, 0) 74%)',
        }}
        animate={
          shouldReduceMotion
            ? {}
            : { x: [0, -28, 0], y: [0, -22, 0], scale: [1, 1.07, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {items.map((item) => (
        <motion.div
          key={`${theme}-${item.id}`}
          className="absolute"
          style={{
            top: item.top,
            left: item.left,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={
            shouldReduceMotion
              ? { opacity: item.opacity * 0.75, scale: 1 }
              : {
                  opacity: [item.opacity * 0.35, item.opacity, item.opacity * 0.35],
                  y: [0, item.driftY, 0],
                  x: [0, item.driftX, 0],
                  rotate: item.rotate ? [0, item.rotate, 0] : [0, 12, 0],
                  scale:
                    item.kind === 'sparkle'
                      ? [0.78, 1.18, 0.78]
                      : [0.92, 1.08, 0.92],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.5 }
              : {
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {item.kind === 'sparkle' && <SparkleGlyph size={item.size} />}
          {item.kind === 'heart' && <HeartGlyph size={item.size} />}
          {item.kind === 'petal' && <PetalGlyph size={item.size} />}
          {item.kind === 'butterfly' && (
            <ButterflyGlyph size={item.size} reduceMotion={shouldReduceMotion} />
          )}
          {item.kind === 'mote' && <MoteGlyph size={item.size} />}
        </motion.div>
      ))}
    </div>
  );
}
