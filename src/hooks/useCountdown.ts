import { useEffect, useMemo, useState } from 'react';

const getRemaining = (target: Date) => {
  const diff = Math.max(target.getTime() - Date.now(), 0);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
};

export const useCountdown = () => {
  const target = useMemo(() => {
    const next = new Date();
    next.setDate(next.getDate() + 9);
    next.setHours(21, 0, 0, 0);
    return next;
  }, []);

  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return remaining;
};
