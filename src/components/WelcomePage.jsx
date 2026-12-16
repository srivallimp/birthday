import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import VintagePaper, { AnimatedHeading, OrnamentalDivider } from './VintagePaper';
import {
  SILK_EASE,
  createContentStagger,
  ctaReveal,
  dividerDraw,
  headingReveal,
  highlightReveal,
  paragraphReveal,
} from '../motion/choreography';

const welcomeStagger = createContentStagger({
  delayChildren: 0.25,
  staggerChildren: 0.085,
});

export default function WelcomePage({ letter, onOpenLetters }) {
  const shouldReduceMotion = useReducedMotion();
  const align = letter.layout?.align || 'left';

  return (
    <VintagePaper pageNumber={letter.id} layout={letter.layout}>
      <motion.div
        variants={welcomeStagger}
        initial="hidden"
        animate="visible"
        className={`w-full max-w-[66ch] ${align === 'center' ? 'mx-auto' : ''}`}
      >
        {/* Animated birthday emblem & eyebrow */}
        <motion.div
          variants={headingReveal}
          className={`mb-4 flex items-center gap-3 sm:mb-5 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          }`}
        >
          <motion.span
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -3, 0], rotate: [0, -5, 5, 0] }
            }
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne-gold/80 bg-blush/90 text-xl shadow-[0_6px_16px_-6px_rgba(123,30,58,0.25)] sm:h-12 sm:w-12 sm:text-2xl"
            role="img"
            aria-label="Birthday cake"
          >
            {letter.emoji}
          </motion.span>
          <p className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-champagne-gold sm:text-xs">
            {letter.eyebrow}
          </p>
        </motion.div>

        {/* Word-by-word animated editorial heading */}
        <AnimatedHeading
          text={letter.title}
          align={align}
          className="text-3xl sm:text-4xl lg:text-[46px]"
        />

        {/* Animated ornamental divider */}
        <motion.div variants={dividerDraw} className="my-6 sm:my-7">
          <OrnamentalDivider symbol="✦" align={align} />
        </motion.div>

        {/* Verbatim welcome letter body */}
        <div className="space-y-4 text-left sm:space-y-5">
          {letter.paragraphs.map((para, index) => {
            if (para.lead) {
              return (
                <motion.p
                  key={index}
                  variants={paragraphReveal}
                  className="font-serif text-xl italic font-medium leading-relaxed text-raspberry sm:text-[23px]"
                >
                  {para.text}
                </motion.p>
              );
            }

            if (para.highlight) {
              return (
                <motion.p
                  key={index}
                  variants={highlightReveal}
                  className="emotional-highlight rounded-r-md py-3.5 pr-4 pl-4 font-serif text-lg font-semibold leading-relaxed text-deep-rose sm:py-4 sm:pr-5 sm:pl-5 sm:text-[20px]"
                >
                  {para.text}
                </motion.p>
              );
            }

            return (
              <motion.p
                key={index}
                variants={paragraphReveal}
                className="font-sans text-[15.5px] leading-[1.84] tracking-[0.005em] text-deep-rose/92 sm:text-[17px] lg:text-[17.5px]"
              >
                {para.text}
              </motion.p>
            );
          })}
        </div>

        {/* Signature animated CTA Button */}
        <motion.div
          variants={ctaReveal}
          className={`mt-8 flex flex-col sm:mt-10 ${
            align === 'center' ? 'items-center' : 'items-start'
          }`}
        >
          <motion.button
            type="button"
            onClick={onOpenLetters}
            whileHover={{ y: -2, scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    boxShadow: [
                      '0 12px 28px -10px rgba(123, 30, 58, 0.45)',
                      '0 18px 36px -8px rgba(168, 50, 88, 0.6)',
                      '0 12px 28px -10px rgba(123, 30, 58, 0.45)',
                    ],
                  }
            }
            transition={{
              boxShadow: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              duration: 0.3,
              ease: SILK_EASE,
            }}
            className="group relative inline-flex min-h-[52px] cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-champagne-gold/85 bg-raspberry px-8 py-3.5 font-serif text-base font-medium tracking-[0.04em] text-blush transition-colors duration-300 hover:bg-deep-rose sm:px-10 sm:text-lg"
          >
            {/* Periodic sweeping champagne-gold light sheen */}
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: ['-120%', '220%'] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: SILK_EASE,
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-champagne-gold/35 to-transparent"
              />
            )}
            <span className="relative z-10">{letter.ctaLabel}</span>
            <motion.span
              className="relative z-10 inline-flex"
              animate={shouldReduceMotion ? {} : { x: [0, 3.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight className="h-4 w-4 text-blush sm:h-5 sm:w-5" strokeWidth={2.2} />
            </motion.span>
          </motion.button>

          <p className="mt-4 font-serif text-xs italic tracking-[0.12em] text-deep-rose/60 sm:text-sm">
            Four personal letters &amp; a closing note await inside
          </p>
        </motion.div>
      </motion.div>
    </VintagePaper>
  );
}
