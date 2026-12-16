import { motion } from 'framer-motion';
import { LETTERS } from '../data/letters';
import { SILK_EASE } from '../motion/choreography';

export default function PageIndicator({ currentIndex, onSelectPage }) {
  const current = LETTERS[currentIndex];
  const progressPercent = ((currentIndex + 1) / LETTERS.length) * 100;

  return (
    <header className="relative z-20 mx-auto w-[95%] sm:w-[92%] md:w-[88%] lg:w-[84%] max-w-[1260px] pt-4 pb-3.5 sm:pt-6 sm:pb-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Editorial folio numeral & chapter name */}
        <div className="flex items-baseline gap-2.5 sm:gap-3">
          <motion.span
            key={current.number}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: SILK_EASE }}
            className="font-serif text-base font-semibold tracking-wider text-deep-rose sm:text-lg"
            aria-live="polite"
          >
            {current.number}
            <span className="mx-1.5 font-normal text-champagne-gold">/</span>
            <span className="font-normal text-deep-rose/65">06</span>
          </motion.span>
          <span
            className="hidden h-3.5 w-px bg-champagne-gold/60 sm:inline-block"
            aria-hidden="true"
          />
          <motion.span
            key={current.shortLabel}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: SILK_EASE }}
            className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-deep-rose/80 sm:text-[13px]"
          >
            {current.shortLabel}
          </motion.span>
        </div>

        {/* Right: Direct accessible page pips so every letter can be revisited anytime */}
        <nav aria-label="Letter pages" className="flex items-center gap-1 sm:gap-1.5">
          {LETTERS.map((letter, idx) => {
            const isActive = idx === currentIndex;
            return (
              <motion.button
                key={letter.id}
                type="button"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => onSelectPage(idx)}
                aria-label={`Go to page ${letter.number}: ${letter.shortLabel}`}
                aria-current={isActive ? 'page' : undefined}
                title={`${letter.number} · ${letter.shortLabel}`}
                className="group relative flex h-8 min-w-[22px] cursor-pointer items-center justify-center rounded-full px-1 transition-colors"
              >
                <motion.span
                  layout
                  transition={{ duration: 0.4, ease: SILK_EASE }}
                  className={`block rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'h-2 w-7 bg-raspberry shadow-[0_0_12px_rgba(168,50,88,0.42)]'
                      : 'h-2 w-2 bg-champagne-gold/65 group-hover:bg-raspberry/75'
                  }`}
                />
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* Subtle hairline journal progress indicator */}
      <div
        className="mt-2.5 h-[2.5px] w-full overflow-hidden rounded-full bg-champagne-gold/25"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={LETTERS.length}
        aria-valuenow={currentIndex + 1}
        aria-label={`Page ${currentIndex + 1} of ${LETTERS.length}`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-champagne-gold via-raspberry to-deep-rose"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.58, ease: SILK_EASE }}
        />
      </div>
    </header>
  );
}
