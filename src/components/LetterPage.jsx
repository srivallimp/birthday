import { motion } from 'framer-motion';
import VintagePaper, { AnimatedHeading, OrnamentalDivider } from './VintagePaper';
import {
  createContentStagger,
  dividerDraw,
  headingReveal,
  highlightReveal,
  paragraphReveal,
} from '../motion/choreography';

export default function LetterPage({ letter, isOpeningTransition = false }) {
  const align = letter.layout?.align || 'center';

  // Hold text briefly after 3D unfolding from Page 01 so the paper settles first
  const contentStagger = createContentStagger({
    delayChildren: isOpeningTransition ? 0.52 : 0.24,
    staggerChildren: 0.08,
  });

  return (
    <VintagePaper pageNumber={letter.id} layout={letter.layout} showFoldCrease>
      <motion.div
        variants={contentStagger}
        initial="hidden"
        animate="visible"
        className={`w-full max-w-[66ch] ${align === 'center' ? 'mx-auto' : ''}`}
      >
        {/* Letter Masthead */}
        <motion.header
          variants={headingReveal}
          className={align === 'left' ? 'text-left' : 'text-center'}
        >
          <p className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-champagne-gold sm:text-xs">
            {letter.eyebrow}
          </p>

          <div className="mt-2.5 sm:mt-3">
            <AnimatedHeading
              text={letter.title}
              emoji={letter.emoji}
              align={align}
              className="text-3xl sm:text-4xl lg:text-[44px]"
            />
          </div>
        </motion.header>

        {/* Ornamental Divider */}
        <motion.div variants={dividerDraw} className="my-6 sm:my-7">
          <OrnamentalDivider symbol="❦" align={align} />
        </motion.div>

        {/* Verbatim Personal Letter Body */}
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

            if (para.closing) {
              return (
                <motion.p
                  key={index}
                  variants={highlightReveal}
                  className="pt-2 text-right font-serif text-lg italic font-medium leading-relaxed text-raspberry sm:text-xl"
                >
                  {para.text}
                </motion.p>
              );
            }

            return (
              <motion.p
                key={index}
                variants={paragraphReveal}
                className="font-sans text-[15.5px] leading-[1.88] tracking-[0.004em] text-deep-rose/92 sm:text-[17px] lg:text-[17.5px]"
              >
                {para.text}
              </motion.p>
            );
          })}
        </div>

        {/* Subtle Stationery Footer Mark */}
        <motion.footer
          variants={paragraphReveal}
          className="mt-9 flex items-center justify-between border-t border-champagne-gold/35 pt-4 text-xs text-deep-rose/65 sm:mt-11 sm:pt-5"
        >
          <span className="font-serif italic tracking-wide">For Srivarshan</span>
          <span className="font-sans tracking-[0.2em] uppercase text-champagne-gold">
            {letter.number} · 06
          </span>
        </motion.footer>
      </motion.div>
    </VintagePaper>
  );
}
