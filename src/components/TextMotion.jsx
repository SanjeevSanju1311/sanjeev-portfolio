import { motion } from 'framer-motion';
import { LAZY_EASE } from '../utils/motion';

/**
 * Slow, lazy staggered character reveal for bold display headlines.
 */
export const SplitCharsReveal = ({
  text,
  className = '',
  delay = 0.15,
  stagger = 0.075,
  duration = 1.35,
  inView = false
}) => {
  const letters = Array.from(text);

  return (
    <span className={className} aria-label={text} style={{ display: 'inline-block' }}>
      {letters.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          aria-hidden="true"
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '115%', opacity: 0, rotateX: 28 }}
            {...(inView
              ? {
                  whileInView: { y: '0%', opacity: 1, rotateX: 0 },
                  viewport: { once: true, amount: 0.3 }
                }
              : {
                  animate: { y: '0%', opacity: 1, rotateX: 0 }
                })}
            transition={{
              duration,
              delay: delay + idx * stagger,
              ease: LAZY_EASE
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/**
 * Slow, lazy word-by-word reveal supporting per-word accent classes.
 */
export const SplitWordsReveal = ({
  words,
  className = '',
  delay = 0.15,
  stagger = 0.07,
  duration = 1.2,
  inView = true
}) => {
  return (
    <span className={className}>
      {words.map((item, idx) => {
        const wordText = typeof item === 'string' ? item : item.text;
        const wordClass = typeof item === 'object' && item.className ? item.className : '';
        const animProps = inView
          ? {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.2 }
            }
          : {
              animate: { y: '0%', opacity: 1 }
            };

        return (
          <span
            key={`${wordText}-${idx}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              marginRight: idx < words.length - 1 ? '0.28em' : 0
            }}
          >
            <motion.span
              className={wordClass}
              style={{ display: 'inline-block' }}
              initial={{ y: '112%', opacity: 0 }}
              {...animProps}
              transition={{
                duration,
                delay: delay + idx * stagger,
                ease: LAZY_EASE
              }}
            >
              {wordText}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

/**
 * Clean baseline mask reveal for any text line or inline node.
 */
export const LineMaskReveal = ({
  children,
  className = '',
  delay = 0.15,
  inView = true,
  duration = 1.25,
  inline = false
}) => {
  const animProps = inView
    ? {
        whileInView: { y: '0%', opacity: 1 },
        viewport: { once: true, amount: 0.2 }
      }
    : {
        animate: { y: '0%', opacity: 1 }
      };

  const displayMode = inline ? 'inline-block' : 'block';

  return (
    <span className={className} style={{ display: displayMode, overflow: 'hidden', verticalAlign: 'bottom' }}>
      <motion.span
        style={{ display: displayMode }}
        initial={{ y: '108%', opacity: 0 }}
        {...animProps}
        transition={{ duration, delay, ease: LAZY_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * Slow lazy floating reveal for paragraphs, taglines, captions, and headings.
 */
export const SoftTextReveal = ({
  children,
  className = '',
  style,
  as = 'div',
  delay = 0.18,
  duration = 1.2,
  y = 24,
  inView = true
}) => {
  const MotionTag = motion[as] || motion.div;
  const animProps = inView
    ? {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 }
      }
    : {
        animate: { opacity: 1, y: 0 }
      };

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      {...animProps}
      transition={{ duration, delay, ease: LAZY_EASE }}
    >
      {children}
    </MotionTag>
  );
};

/**
 * Minimal dual-layer vertical slot glide on hover (zero glyph scrambling).
 */
export const KineticText = ({ text, className = '', scrambleOnMount = false }) => {
  const inner = (
    <span className={`kinetic-text-wrap ${className}`.trim()}>
      <span className="kinetic-text-primary">{text}</span>
      <span className="kinetic-text-clone" aria-hidden="true">
        {text}
      </span>
    </span>
  );

  if (!scrambleOnMount) {
    return inner;
  }

  return (
    <motion.span
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'middle' }}
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 0.75, ease: LAZY_EASE }}
    >
      {inner}
    </motion.span>
  );
};

// Backwards-compatible alias used across sections
export const ScrambleText = KineticText;
