import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const SOFT_EASE = [0.22, 1, 0.36, 1];

const PHRASES = ['Design', 'Engineer', 'Create'];
const CURTAIN_COLUMNS = [0, 1, 2, 3, 4];

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isCompleteLock, setIsCompleteLock] = useState(false);

  useEffect(() => {
    const duration = 4000; // 4.0s organic 60fps liquid fill
    let frameId;
    let lockTimer;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);

      // Gentle editorial S-curve easing for realistic ink fill pacing
      const eased =
        t < 0.5
          ? 2 * t * t
          : 1 - Math.pow(-2 * t + 2, 2) / 2;

      const value = Math.min(eased * 100, 100);
      setProgress(value);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setIsCompleteLock(true);
        lockTimer = setTimeout(() => {
          onComplete();
        }, 550);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (lockTimer) clearTimeout(lockTimer);
    };
  }, [onComplete]);

  const roundedProgress = Math.round(progress);
  const formattedProgress = String(roundedProgress).padStart(2, '0');
  const phraseIdx = progress < 34 ? 0 : progress < 72 ? 1 : 2;

  return (
    <motion.div
      className="loader-light-stage"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: 1.05 } }}
      aria-label="Loading portfolio"
    >
      {/* 5 Staggered Studio-White Architectural Curtain Panels */}
      <div className="loader-curtain-grid" aria-hidden="true">
        {CURTAIN_COLUMNS.map((colIdx) => (
          <motion.div
            key={colIdx}
            className="loader-curtain-col"
            initial={{ y: '0%' }}
            exit={{
              y: '-105%',
              transition: {
                duration: 0.88,
                delay: 0.14 + colIdx * 0.065,
                ease: CURTAIN_EASE
              }
            }}
          >
            <motion.span
              className="loader-col-guide"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 1.1,
                delay: 0.06 + colIdx * 0.08,
                ease: SOFT_EASE
              }}
            />
            <span className="loader-col-amber-lip" />
          </motion.div>
        ))}
      </div>

      {/* Minimalist Centerpiece Typography & Rising Ink Progress */}
      <motion.div
        className="loader-center-stage"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: -26,
          filter: 'blur(6px)',
          transition: { duration: 0.36, ease: CURTAIN_EASE }
        }}
        transition={{ duration: 0.75, ease: SOFT_EASE }}
      >
        {/* Tiny Minimal Studio Tag */}
        <motion.span
          className="loader-studio-kicker"
          initial={{ opacity: 0, letterSpacing: '0.42em' }}
          animate={{ opacity: 1, letterSpacing: '0.28em' }}
          transition={{ duration: 0.9, ease: SOFT_EASE }}
        >
          PORTFOLIO EDITION
        </motion.span>

        {/* Giant Liquid-Ink Wordmark acting as the Progress Container */}
        <div className="loader-wordmark-box">
          {/* Base Hollow Stroke Layer */}
          <span className="loader-wordmark-outline" aria-hidden="true">
            SANJEEV
          </span>

          {/* Dynamic Rising Obsidian Ink Layer */}
          <span
            className="loader-wordmark-fill"
            style={{
              clipPath: `inset(${100 - progress}% 0% 0% 0%)`
            }}
            aria-hidden="true"
          >
            SANJEEV
          </span>

          {/* Razor Amber Waterline Meniscus sweeping bottom -> top */}
          {progress > 1 && progress < 99.2 && (
            <span
              className="loader-ink-meniscus"
              style={{ bottom: `${progress}%` }}
              aria-hidden="true"
            />
          )}

          {/* Completion Silk Sheen sweep across solidified SANJEEV */}
          {isCompleteLock && (
            <motion.span
              className="loader-complete-sheen"
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 1, 0] }}
              transition={{ duration: 0.55, ease: SOFT_EASE }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Sleek Hairline Progress & Minimal Split Readout */}
        <div className="loader-meta-bar">
          <div className="loader-hairline-track">
            <div
              className="loader-hairline-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="loader-meta-row">
            <div className="loader-phrase-mask">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PHRASES[phraseIdx]}
                  className="loader-craft-word"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.35, ease: SOFT_EASE }}
                >
                  {PHRASES[phraseIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="loader-counter-group">
              <span className="loader-counter-digits">{formattedProgress}</span>
              <span className="loader-counter-pct">%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Loader;
