import { useEffect, useRef } from 'react';

import { useTabDraft } from '@/components/layout/navigation/PageTab/draftContext';

export const useTabAwareInterval = (
  callback: () => void,
  delay: number | null | undefined,
  options: { enabled?: boolean } = {},
) => {
  const tabContext = useTabDraft();
  const callbackRef = useRef(callback);
  const enabled = options.enabled ?? true;
  const isActive = tabContext?.isActive ?? true;

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled || !isActive || delay == null) return;

    const intervalId = setInterval(() => {
      callbackRef.current();
    }, delay);

    return () => clearInterval(intervalId);
  }, [delay, enabled, isActive]);
};
