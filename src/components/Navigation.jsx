import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { LETTERS } from '../data/letters';
import { SILK_EASE } from '../motion/choreography';

export default function Navigation({
  currentIndex,
  onPrev,
  onNext,
  onRestart,
}) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === LETTERS.length - 1;
  const prevLetter = !isFirst ? LETTERS[currentIndex - 1] : null;
  const nextLetter = !isLast ? LETTERS[currentIndex + 1] : null;

  return (
    <motion.nav
      aria-label="Letter navigation"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.2, ease: SILK_EASE }}
      className="relative z-20 mx-auto mt-6 mb-9 flex w-[95%] sm:w-[92%] md:w-[88%] lg:w-[84%] max-w-[1260px] items-center justify-between gap-3 sm:mt-8 sm:mb-12"
    >
      {/* Previous Button */}
      <div className="flex-1">
        {!isFirst ? (
          <motion.button
            type="button"
            onClick={onPrev}
            whileHover={{ x: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: SILK_EASE }}
            className="group inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-champagne-gold/80 bg-blush/92 px-4 py-2.5 text-sm font-medium text-deep-rose shadow-[0_8px_20px_-8px_rgba(123,30,58,0.22)] transition-colors duration-300 hover:border-raspberry/80 hover:bg-dusty-pink/30 sm:px-5"
          >
            <ChevronLeft
              className="h-4 w-4 text-raspberry transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={2.2}
            />
            <span className="flex flex-col items-start text-left leading-tight">
              <span className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-deep-rose/65">
                Previous
              </span>
              <span className="hidden font-serif text-sm text-deep-rose sm:inline">
                {prevLetter.shortLabel}
              </span>
            </span>
          </motion.button>
        ) : (
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-deep-rose/60">
            <span className="h-px w-5 bg-champagne-gold/75" aria-hidden="true" />
            Page 01 of 06
          </span>
        )}
      </div>

      {/* Subtle center folio separator */}
      <motion.div
        animate={{ rotate: [0, 180, 360] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="hidden items-center gap-2 text-xs text-champagne-gold sm:flex"
        aria-hidden="true"
      >
        <span>✦</span>
      </motion.div>

      {/* Next / Revisit Button */}
      <div className="flex flex-1 justify-end">
        {!isLast ? (
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ x: 3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: SILK_EASE }}
            className={`group inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 sm:px-5 ${
              isFirst
                ? 'border border-champagne-gold/80 bg-blush/92 text-deep-rose shadow-[0_8px_20px_-8px_rgba(123,30,58,0.2)] hover:border-raspberry/80 hover:bg-dusty-pink/30'
                : 'border border-raspberry bg-raspberry text-blush shadow-[0_12px_26px_-10px_rgba(123,30,58,0.5)] hover:border-deep-rose hover:bg-deep-rose'
            }`}
          >
            <span className="flex flex-col items-end text-right leading-tight">
              <span
                className={`text-[10.5px] font-semibold tracking-[0.12em] uppercase ${
                  isFirst ? 'text-deep-rose/65' : 'text-blush/85'
                }`}
              >
                {currentIndex === LETTERS.length - 2 ? 'Final Page' : 'Next'}
              </span>
              <span
                className={`hidden font-serif text-sm sm:inline ${
                  isFirst ? 'text-deep-rose' : 'text-blush'
                }`}
              >
                {nextLetter.shortLabel}
              </span>
            </span>
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                isFirst ? 'text-raspberry' : 'text-blush'
              }`}
              strokeWidth={2.2}
            />
          </motion.button>
        ) : (
          <motion.button
            type="button"
            onClick={onRestart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: SILK_EASE }}
            className="group inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border border-raspberry bg-raspberry px-5 py-2.5 text-sm font-medium text-blush shadow-[0_12px_26px_-10px_rgba(123,30,58,0.5)] transition-colors duration-300 hover:border-deep-rose hover:bg-deep-rose"
          >
            <RotateCcw
              className="h-4 w-4 text-blush transition-transform duration-500 group-hover:-rotate-180"
              strokeWidth={2}
            />
            <span className="font-serif tracking-wide">Read From Start</span>
          </motion.button>
        )}
      </div>
    </motion.nav>
  );
}
