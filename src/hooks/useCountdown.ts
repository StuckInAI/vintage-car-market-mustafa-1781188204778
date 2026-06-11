import { useEffect, useState } from 'react';

export type Countdown = {
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  expired: boolean;
};

export function useCountdown(endTime: number): Countdown {
  const compute = (): Countdown => {
    const diff = endTime - Date.now();
    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, totalMs: 0, expired: true };
    const totalSec = Math.floor(diff / 1000);
    return {
      hours: Math.floor(totalSec / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      totalMs: diff,
      expired: false,
    };
  };

  const [cd, setCd] = useState<Countdown>(compute());

  useEffect(() => {
    const t = setInterval(() => setCd(compute()), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endTime]);

  return cd;
}
