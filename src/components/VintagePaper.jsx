import { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { SILK_EASE, wordContainer, wordItem } from '../motion/choreography';

const STACK_ANGLES = {
  1: { back: -1.1, mid: 0.75 },
  2: { back: -0.95, mid: 0.9 },
  3: { back: 1.0, mid: -0.8 },
  4: { back: -1.05, mid: 0.7 },
  5: { back: 0.9, mid: -0.95 },
  6: { back: -0.85, mid: 0.8 },
};

function CornerFiligree({ position }) {
  const positionClasses = {
    'top-left': 'top-3 left-3 sm:top-4 sm:left-4 lg:top-5 lg:left-5',
    'top-right': 'top-3 right-3 sm:top-4 sm:right-4 lg:top-5 lg:right-5 -scale-x-100',
    'bottom-left': 'bottom-3 left-3 sm:bottom-4 sm:left-4 lg:bottom-5 lg:left-5 -scale-y-100',
    'bottom-right': 'bottom-3 right-3 sm:bottom-4 sm:right-4 lg:bottom-5 lg:right-5 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      className={`pointer-events-none absolute z-20 h-7 w-7 text-champagne-gold/80 sm:h-9 sm:w-9 ${positionClasses[position]}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 29V9C3 5.686 5.686 3 9 3H29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 21V11.5C8.5 9.843 9.843 8.5 11.5 8.5H21"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="8.5" r="1.6" fill="currentColor" fillOpacity="0.9" />
      <path
        d="M3 15.5C5.2 15.5 6.8 13.9 6.8 11.7"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M15.5 3C15.5 5.2 13.9 6.8 11.7 6.8"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AnimatedHeading({ text, emoji, align = 'center', className = '' }) {
  const words = text.split(' ');
  const justifyClass =
    align === 'left' ? 'justify-start text-left' : 'justify-center text-center';

  return (
    <motion.h1
      variants={wordContainer}
      className={`flex flex-wrap items-baseline gap-x-[0.28em] gap-y-1 font-serif font-semibold leading-[1.15] tracking-[-0.01em] text-deep-rose ${justifyClass} ${className}`}
      style={{ perspective: '600px' }}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={wordItem}
          className="inline-block origin-bottom"
        >
          {word}
        </motion.span>
      ))}
      {emoji && (
        <motion.span
          variants={wordItem}
          animate={{ y: [0, -3, 0], rotate: [0, 6, -4, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="inline-block text-[0.82em] align-middle"
          role="img"
          aria-hidden="true"
        >
          {emoji}
        </motion.span>
      )}
    </motion.h1>
  );
}

export function OrnamentalDivider({ className = '', symbol = '✦', align = 'center' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`flex items-center gap-3 text-champagne-gold ${
        align === 'left' ? 'justify-start' : 'justify-center'
      } ${className}`}
      aria-hidden="true"
    >
      {align === 'center' && (
        <span className="h-px flex-1 max-w-[110px] bg-gradient-to-r from-transparent via-champagne-gold/75 to-champagne-gold" />
      )}
      <span className="h-1.5 w-1.5 rotate-45 bg-champagne-gold/80" />
      <motion.span
        className="text-xs leading-none tracking-widest text-champagne-gold"
        animate={shouldReduceMotion ? {} : { rotate: [0, 180, 360], scale: [1, 1.18, 1] }}
        transition={
          shouldReduceMotion
            ? {}
            : { duration: 10, repeat: Infinity, ease: 'linear' }
        }
      >
        {symbol}
      </motion.span>
      <span className="h-1.5 w-1.5 rotate-45 bg-champagne-gold/80" />
      <span className="h-px flex-1 max-w-[110px] bg-gradient-to-l from-transparent via-champagne-gold/75 to-champagne-gold" />
    </div>
  );
}

export default function VintagePaper({
  children,
  pageNumber = 1,
  layout,
  showFoldCrease = false,
  className = '',
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const angles = STACK_ANGLES[pageNumber] || STACK_ANGLES[1];
  const framing = layout?.framing || 'dual-wings';

  // Restrained interactive 3D pointer tilt on desktop
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 150, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 150, damping: 24 });

  const handlePointerMove = useCallback(
    (e) => {
      if (shouldReduceMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rawTiltX.set(-py * 2.2);
      rawTiltY.set(px * 2.2);
    },
    [shouldReduceMotion, rawTiltX, rawTiltY]
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  }, [rawTiltX, rawTiltY]);

  // Desktop non-overlapping safe padding calibrated per floral wing composition
  const desktopContentPadding =
    framing === 'left-wing'
      ? 'md:pl-[33%] md:pr-12 lg:pl-[34%] lg:pr-16 xl:pl-[35%] xl:pr-20 md:py-14 lg:py-16'
      : framing === 'right-wing'
        ? 'md:pl-12 md:pr-[33%] lg:pl-16 lg:pr-[34%] xl:pl-20 xl:pr-[35%] md:py-14 lg:py-16'
        : 'md:px-[21%] lg:px-[21%] xl:px-[20%] md:py-14 lg:py-16';

  return (
    <div
      ref={cardRef}
      className={`relative mx-auto w-[95%] sm:w-[92%] md:w-[88%] lg:w-[84%] max-w-[1260px] ${className}`}
      style={{ perspective: '1600px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {/* Layer 1: Back-most underlay stationery sheet */}
      <motion.div
        aria-hidden="true"
        className="vintage-underlay-secondary pointer-events-none absolute inset-0 hidden sm:block"
        animate={
          shouldReduceMotion
            ? { rotate: angles.back }
            : {
                rotate: isHovered ? angles.back - 0.35 : angles.back,
                x: isHovered ? -7 : -2,
                y: isHovered ? 6 : 3,
              }
        }
        transition={{ duration: 0.55, ease: SILK_EASE }}
      />

      {/* Layer 2: Mid underlay stationery sheet */}
      <motion.div
        aria-hidden="true"
        className="vintage-underlay-primary pointer-events-none absolute inset-x-1 inset-y-0 sm:inset-0"
        animate={
          shouldReduceMotion
            ? { rotate: angles.mid }
            : {
                rotate: isHovered ? angles.mid + 0.35 : angles.mid,
                x: isHovered ? 6 : 2,
                y: isHovered ? 5 : 2,
              }
        }
        transition={{ duration: 0.55, ease: SILK_EASE }}
      />

      {/* Layer 3: Wide Vintage Stationery Sheet with Unstretched Non-Overlapping Floral Artwork */}
      <motion.article
        className="vintage-paper-sheet relative w-full overflow-hidden"
        style={{
          rotateX: shouldReduceMotion ? 0 : tiltX,
          rotateY: shouldReduceMotion ? 0 : tiltY,
          transformStyle: 'preserve-3d',
        }}
        animate={
          shouldReduceMotion
            ? { y: 0 }
            : {
                y: isHovered ? -4 : 0,
              }
        }
        transition={{ duration: 0.45, ease: SILK_EASE }}
      >
        {/* MOBILE (< md): Full portrait layout backdrop with generous top/bottom floral framing */}
        {layout?.image && (
          <motion.img
            src={layout.image}
            alt=""
            aria-hidden="true"
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.15, ease: SILK_EASE }}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center md:hidden"
          />
        )}

        {/* DESKTOP / TABLET (>= md): Unstretched floral artwork wings feathered seamlessly into the wide Blush sheet */}
        {layout?.image && framing === 'left-wing' && (
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: SILK_EASE }}
            className="floral-mask-left pointer-events-none absolute inset-y-0 left-0 hidden w-[44%] overflow-hidden md:block"
          >
            <img
              src={layout.image}
              alt=""
              className="h-full w-full select-none object-cover object-left"
            />
          </motion.div>
        )}

        {layout?.image && framing === 'right-wing' && (
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: SILK_EASE }}
            className="floral-mask-right pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] overflow-hidden md:block"
          >
            <img
              src={layout.image}
              alt=""
              className="h-full w-full select-none object-cover object-right"
            />
          </motion.div>
        )}

        {layout?.image && framing === 'dual-wings' && (
          <>
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: SILK_EASE }}
              className="floral-mask-dual-left pointer-events-none absolute inset-y-0 left-0 hidden w-[29%] overflow-hidden md:block"
            >
              <img
                src={layout.image}
                alt=""
                className="h-full w-full select-none object-cover object-left"
              />
            </motion.div>
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: SILK_EASE }}
              className="floral-mask-dual-right pointer-events-none absolute inset-y-0 right-0 hidden w-[29%] overflow-hidden md:block"
            >
              <img
                src={layout.image}
                alt=""
                className="h-full w-full select-none object-cover object-right"
              />
            </motion.div>
          </>
        )}

        {/* Tactile cotton paper grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain-overlay pointer-events-none absolute inset-0 opacity-85"
        />

        {/* Delicate horizontal letter-fold crease for Pages 02–05 */}
        {showFoldCrease && (
          <div
            aria-hidden="true"
            className="letter-fold-crease pointer-events-none absolute inset-x-6 top-1/2 h-6 -translate-y-1/2 opacity-75"
          />
        )}

        {/* Cinematic golden light sheen sweeping diagonally across card on entrance */}
        {!shouldReduceMotion && (
          <motion.div
            key={`sheen-${pageNumber}`}
            aria-hidden="true"
            initial={{ x: '-130%', opacity: 0 }}
            animate={{ x: '165%', opacity: [0, 0.5, 0] }}
            transition={{ duration: 1.4, delay: 0.25, ease: SILK_EASE }}
            className="pointer-events-none absolute inset-y-0 z-20 w-1/3 -skew-x-12"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(244, 221, 228, 0.42) 45%, rgba(197, 160, 106, 0.28) 55%, transparent 100%)',
            }}
          />
        )}

        {/* Double Champagne Gold stationery hairline borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 z-20 rounded-[6px] border border-champagne-gold/42 sm:inset-3.5 lg:inset-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14px] z-20 rounded-[4px] border border-champagne-gold/20 sm:inset-[19px] lg:inset-[22px]"
        />

        {/* Handcrafted corner filigree ornaments */}
        <CornerFiligree position="top-left" />
        <CornerFiligree position="top-right" />
        <CornerFiligree position="bottom-left" />
        <CornerFiligree position="bottom-right" />

        {/* Editorial Content Area:
            - On mobile (< md): sits inside a soft blush sanctuary inset so top/bottom flowers shine while text is 100% crisp and non-overlapping.
            - On tablet/desktop (>= md): sits cleanly in the wide open non-overlapping stationery expanse next to/between the floral wings! */}
        <div
          className={`relative z-10 px-4 py-12 sm:px-7 sm:py-14 ${desktopContentPadding}`}
        >
          <div className="mobile-reading-sanctuary rounded-xl px-5 py-7 sm:px-8 sm:py-9 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
            {children}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
