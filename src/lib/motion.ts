/**
 * Shared Motion (motion/react) presets. Curves match the GSAP "site.*" eases and
 * the --ease-* tokens so both libraries feel identical.
 *
 * Use `m.*` components (not `motion.*`): <LazyMotion strict> in providers keeps the
 * Motion bundle small and throws if a full `motion.*` component sneaks in.
 */
export const ease = {
  out: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  inOut: [0.85, 0, 0.15, 1],
} as const;
