/**
 * Enhanced Shot-Director Motion Choreography
 * ------------------------------------------
 * Richer cinematic page turns, 3D paper-unfold entrance, word-by-word heading
 * shimmer, ink-blur paragraph reveals, and animated ornamental flourishes.
 */

export const SILK_EASE = [0.22, 1, 0.36, 1];
export const PAPER_SETTLE_EASE = [0.16, 1, 0.3, 1];
export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
  mass: 0.9,
};

export const pageTransitionVariants = {
  initial: ({ direction = 1, mode = 'slide' } = {}) => {
    if (mode === 'welcome') {
      return {
        opacity: 0,
        y: 36,
        scale: 0.93,
        rotateX: -10,
        transformPerspective: 1500,
      };
    }

    if (mode === 'unfold') {
      return {
        opacity: 0,
        rotateX: -24,
        rotateY: 12,
        y: 44,
        scale: 0.86,
        transformPerspective: 1500,
        transformOrigin: 'top center',
      };
    }

    if (mode === 'final') {
      return {
        opacity: 0,
        y: 40,
        scale: 0.9,
        rotateX: -8,
        transformPerspective: 1500,
      };
    }

    return {
      opacity: 0,
      x: direction > 0 ? 84 : -84,
      y: 16,
      scale: 0.93,
      rotateY: direction > 0 ? -14 : 14,
      rotateZ: direction > 0 ? 1.4 : -1.4,
      transformPerspective: 1500,
    };
  },

  animate: ({ mode = 'slide' } = {}) => {
    if (mode === 'unfold') {
      return {
        opacity: 1,
        rotateX: 0,
        rotateY: 0,
        y: 0,
        scale: 1,
        transformPerspective: 1500,
        transformOrigin: 'top center',
        transition: {
          duration: 1.05,
          ease: PAPER_SETTLE_EASE,
        },
      };
    }

    if (mode === 'final') {
      return {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transformPerspective: 1500,
        transition: {
          duration: 1.05,
          ease: SILK_EASE,
        },
      };
    }

    if (mode === 'welcome') {
      return {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transformPerspective: 1500,
        transition: {
          duration: 0.95,
          ease: PAPER_SETTLE_EASE,
        },
      };
    }

    return {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotateY: 0,
      rotateZ: 0,
      transformPerspective: 1500,
      transition: {
        duration: 0.74,
        ease: PAPER_SETTLE_EASE,
      },
    };
  },

  exit: ({ direction = 1, mode = 'slide' } = {}) => {
    if (mode === 'unfold') {
      return {
        opacity: 0,
        rotateX: 16,
        rotateY: -6,
        y: -36,
        scale: 0.92,
        transformPerspective: 1500,
        transition: {
          duration: 0.48,
          ease: [0.4, 0, 1, 1],
        },
      };
    }

    return {
      opacity: 0,
      x: direction > 0 ? -74 : 74,
      y: -10,
      scale: 0.94,
      rotateY: direction > 0 ? 12 : -12,
      rotateZ: direction > 0 ? -1.1 : 1.1,
      transformPerspective: 1500,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 1, 1],
      },
    };
  },
};

export const createContentStagger = ({
  delayChildren = 0.22,
  staggerChildren = 0.08,
} = {}) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
});

export const headingReveal = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.72,
      ease: SILK_EASE,
    },
  },
};

export const wordContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

export const wordItem = {
  hidden: {
    opacity: 0,
    y: 18,
    rotateX: -22,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: SILK_EASE,
    },
  },
};

export const dividerDraw = {
  hidden: {
    opacity: 0,
    scaleX: 0.2,
  },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 0.78,
      ease: SILK_EASE,
    },
  },
};

export const paragraphReveal = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: 'blur(3px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.62,
      ease: SILK_EASE,
    },
  },
};

export const highlightReveal = {
  hidden: {
    opacity: 0,
    x: -10,
    y: 14,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.78,
      delay: 0.08,
      ease: SILK_EASE,
    },
  },
};

export const ctaReveal = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      delay: 0.14,
      ease: SILK_EASE,
    },
  },
};
