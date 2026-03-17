import { startTransition, useEffect, useRef, useState } from 'react';

/**
 * Returns a deferred version of `value` that updates after a fixed delay.
 *
 * Unlike React's built-in `useDeferredValue`, this hook adds a real timer-based
 * delay before scheduling the update in a transition.
 *
 * @template T
 * @param value - The source value to defer.
 * @param delay - Delay in milliseconds before updating the deferred value.
 * @returns The deferred value.
 */
export function useDeferredValueWithDelay<T>(value: T, delay = 5): T {
  const [deferredValue, setDeferredValue] = useState<T>(value);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const safeDelay = Number.isFinite(delay) ? Math.max(0, delay) : 0;

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      startTransition(() => {
        setDeferredValue(value);
      });
    }, safeDelay);

    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [value, delay]);

  return deferredValue;
}

export default useDeferredValueWithDelay;