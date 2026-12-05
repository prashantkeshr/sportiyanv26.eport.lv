import { useEffect, useState } from 'react';

export function useCountUp(target: number, active: boolean, duration = 1600): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || target <= 0) return;
    setCount(0);
    const start = performance.now();
    let raf: number;
    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return count;
}
