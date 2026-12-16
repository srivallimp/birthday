import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LETTERS } from './data/letters';
import { pageTransitionVariants } from './motion/choreography';
import AmbientBackdrop from './components/AmbientBackdrop';
import PageIndicator from './components/PageIndicator';
import Navigation from './components/Navigation';
import WelcomePage from './components/WelcomePage';
import LetterPage from './components/LetterPage';
import FinalPage from './components/FinalPage';

export default function App() {
  const [navState, setNavState] = useState({
    index: 0,
    direction: 1,
    mode: 'welcome',
  });

  const currentLetter = LETTERS[navState.index];

  // Preload all 6 layout images on mount so page turns are instantaneous with zero flicker
  useEffect(() => {
    LETTERS.forEach((letter) => {
      if (letter.layout?.image) {
        const img = new Image();
        img.src = letter.layout.image;
      }
    });
  }, []);

  const goToPage = useCallback((targetIndex, explicitMode = null) => {
    setNavState((prev) => {
      if (targetIndex < 0 || targetIndex >= LETTERS.length || targetIndex === prev.index) {
        return prev;
      }

      const direction = targetIndex > prev.index ? 1 : -1;
      let mode = explicitMode;

      if (!mode) {
        if (prev.index === 0 && targetIndex === 1) {
          mode = 'unfold';
        } else if (targetIndex === LETTERS.length - 1) {
          mode = 'final';
        } else {
          mode = 'slide';
        }
      }

      return {
        index: targetIndex,
        direction,
        mode,
      };
    });
  }, []);

  const handleOpenLetters = useCallback(() => {
    goToPage(1, 'unfold');
  }, [goToPage]);

  const handleNext = useCallback(() => {
    setNavState((prev) => {
      const nextIndex = prev.index + 1;
      if (nextIndex >= LETTERS.length) return prev;
      const mode =
        prev.index === 0
          ? 'unfold'
          : nextIndex === LETTERS.length - 1
            ? 'final'
            : 'slide';
      return { index: nextIndex, direction: 1, mode };
    });
  }, []);

  const handlePrev = useCallback(() => {
    setNavState((prev) => {
      const prevIndex = prev.index - 1;
      if (prevIndex < 0) return prev;
      return { index: prevIndex, direction: -1, mode: 'slide' };
    });
  }, []);

  const handleRestart = useCallback(() => {
    goToPage(0, 'slide');
  }, [goToPage]);

  // Smooth scroll back to top whenever changing letters
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navState.index]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const transitionCustom = {
    direction: navState.direction,
    mode: navState.mode,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="vintage-desk relative flex min-h-screen flex-col overflow-x-hidden px-0 sm:px-3 md:px-4">
        {/* Per-page themed ambient sparkles, fluttering butterflies, drifting petals & hearts */}
        <AmbientBackdrop theme={currentLetter.layout?.theme || 'celebration'} />

        {/* Top Editorial Page Indicator (01 / 06 + progress + direct page selector) */}
        <PageIndicator
          currentIndex={navState.index}
          onSelectPage={(idx) => goToPage(idx)}
        />

        {/* Main 3D Perspective Letter Stage */}
        <main className="relative z-10 flex flex-1 flex-col items-center justify-center py-1 sm:py-3">
          <div className="w-full" style={{ perspective: '1500px' }}>
            <AnimatePresence mode="wait" custom={transitionCustom}>
              <motion.div
                key={currentLetter.id}
                custom={transitionCustom}
                variants={pageTransitionVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full"
              >
                {currentLetter.type === 'welcome' && (
                  <WelcomePage
                    letter={currentLetter}
                    onOpenLetters={handleOpenLetters}
                  />
                )}

                {currentLetter.type === 'letter' && (
                  <LetterPage
                    letter={currentLetter}
                    isOpeningTransition={navState.mode === 'unfold'}
                  />
                )}

                {currentLetter.type === 'final' && (
                  <FinalPage letter={currentLetter} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Bottom Accessible Navigation */}
        <Navigation
          currentIndex={navState.index}
          onPrev={handlePrev}
          onNext={handleNext}
          onRestart={handleRestart}
        />
      </div>
    </MotionConfig>
  );
}
