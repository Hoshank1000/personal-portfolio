/**
 * SHARED MOTION TOKENS
 * --------------------
 * Change easing curves and hero timings here to re-time the whole experience.
 * EASE_OUT is a long, soft deceleration: quick to start, gentle to settle.
 */

export type EasingTuple = [number, number, number, number];

/** Smooth deceleration used for most reveals. */
export const EASE_OUT: EasingTuple = [0.16, 1, 0.3, 1];

/** Symmetric curve used for fades and wipes. */
export const EASE_IN_OUT: EasingTuple = [0.65, 0, 0.35, 1];

/** Standard scene durations, in seconds. */
export const DURATION = {
  fast: 0.35,
  base: 0.65,
  slow: 0.95,
} as const;

/**
 * Hero entrance choreography, in seconds.
 * Delays are small on purpose: the visitor should read the headline within
 * the first moment of arriving, not watch a loading sequence.
 */
export const heroTiming = {
  coverFadeDelay: 0.38,
  coverFadeDuration: 0.65,
  lineDelay: 0.2,
  lineDuration: 0.85,
  headlineStart: 0.58,
  headlineStagger: 0.1,
  headlineDuration: 0.95,
  visualDelay: 0.82,
  bodyDelay: 0.98,
  ctaDelay: 1.08,
  scrollDelay: 1.32,
} as const;
