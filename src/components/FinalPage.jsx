import { motion, useReducedMotion } from 'framer-motion';
import VintagePaper, { AnimatedHeading, OrnamentalDivider } from './VintagePaper';
import {
  SILK_EASE,
  createContentStagger,
  dividerDraw,
  headingReveal,
  highlightReveal,
  paragraphReveal,
} from '../motion/choreography';

// Held beat before the final chapter reveals its message
const finalStagger = createContentStagger({
  delayChildren: 0.42,
  staggerChildren: 0.08,
});

function ClosingWaxSeal({ align = 'left' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={highlightReveal}
      className={`mt-9 flex flex-col pt-3 sm:mt-11 ${
        align === 'center' ? 'items-center' : 'items-start'
      }`}
    >
      <OrnamentalDivider className="mb-6 w-full sm:mb-7" symbol="✦" align={align} />

      <div className="flex items-center gap-4 sm:gap-5">
        <div className="relative flex items-center justify-center">
          {/* Double radiating celebratory champagne-gold halo rings */}
          <motion.div
            aria-hidden="true"
            className="absolute h-20 w-20 rounded-full border border-champagne-gold/45 sm:h-24 sm:w-24"
            animate={
              shouldReduceMotion
                ? { opacity: 0.45 }
                : {
                    scale: [0.92, 1.18, 0.92],
                    opacity: [0.25, 0.65, 0.25],
                  }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute h-24 w-24 rounded-full border border-raspberry/25 sm:h-28 sm:w-28"
            animate={
              shouldReduceMotion
                ? { opacity: 0.25 }
                : {
                    scale: [1, 1.24, 1],
                    opacity: [0.12, 0.36, 0.12],
                  }
            }
            transition={{ duration: 4.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Wax Seal strictly in Raspberry, Deep Rose, Champagne Gold, Blush */}
          <motion.div
            initial={{ scale: 0.78, rotate: -14, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: SILK_EASE }}
            whileHover={{ scale: 1.07, rotate: 4 }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-champagne-gold/85 bg-gradient-to-br from-raspberry to-deep-rose shadow-[0_12px_28px_-10px_rgba(123,30,58,0.58)] sm:h-16 sm:w-16"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne-gold/60 sm:h-[52px] sm:w-[52px]">
              <span className="font-serif text-base font-semibold italic tracking-wider text-blush sm:text-lg">
                S
              </span>
            </div>
          </motion.div>
        </div>

        <div>
          <p className="font-serif text-sm font-semibold italic tracking-[0.06em] text-deep-rose sm:text-base">
            Happy Birthday, Srivarshan 🎂
          </p>
          <p className="mt-0.5 font-sans text-[11px] tracking-[0.22em] uppercase text-champagne-gold">
            With love &amp; warmest wishes
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function FinalPage({ letter }) {
  const shouldReduceMotion = useReducedMotion();
  const align = letter.layout?.align || 'left';

  return (
    <VintagePaper pageNumber={letter.id} layout={letter.layout}>
      <motion.div
        variants={finalStagger}
        initial="hidden"
        animate="visible"
        className={`w-full max-w-[66ch] ${align === 'center' ? 'mx-auto' : ''}`}
      >
        {/* Final Chapter Header */}
        <motion.header
          variants={headingReveal}
          className={align === 'center' ? 'text-center' : 'text-left'}
        >
          <div
            className={`mb-3 flex items-center gap-3 ${
              align === 'center' ? 'justify-center' : 'justify-start'
            }`}
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? {}
                  : { scale: [1, 1.15, 1], rotate: [0, 10, -8, 0] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-gold/75 bg-blush/90 text-lg shadow-[0_6px_14px_-6px_rgba(123,30,58,0.22)] sm:h-11 sm:w-11 sm:text-xl"
              role="img"
              aria-label="Glowing star"
            >
              {letter.emoji}
            </motion.span>
            <p className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-champagne-gold sm:text-xs">
              {letter.eyebrow}
            </p>
          </div>

          <AnimatedHeading
            text={letter.title}
            align={align}
            className="text-3xl sm:text-4xl lg:text-[45px]"
          />
        </motion.header>

        {/* Ornamental Divider */}
        <motion.div variants={dividerDraw} className="my-6 sm:my-7">
          <OrnamentalDivider symbol="✦" align={align} />
        </motion.div>

        {/* Verbatim Final English Letter */}
        <div className="space-y-5 text-left sm:space-y-6">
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

            if (para.highlight && para.closing) {
              return (
                <motion.p
                  key={index}
                  variants={highlightReveal}
                  className="mt-6 rounded-md border border-champagne-gold/65 bg-dusty-pink/20 px-5 py-4 font-serif text-lg font-semibold italic leading-relaxed text-deep-rose sm:mt-7 sm:px-6 sm:py-5 sm:text-xl"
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
                  className="emotional-highlight rounded-r-md py-3.5 pr-4 pl-4 font-serif text-lg font-semibold italic leading-[1.78] text-deep-rose sm:py-4 sm:pr-5 sm:pl-5 sm:text-[20px]"
                >
                  {para.text}
                </motion.p>
              );
            }

            return (
              <motion.p
                key={index}
                variants={paragraphReveal}
                className="font-sans text-[15.5px] leading-[1.86] tracking-[0.004em] text-deep-rose/92 sm:text-[17px] lg:text-[17.5px]"
              >
                {para.text}
              </motion.p>
            );
          })}
        </div>

        {/* Cinematic Birthday Closing Wax-Seal Flourish */}
        <ClosingWaxSeal align={align} />
      </motion.div>
    </VintagePaper>
  );
}
