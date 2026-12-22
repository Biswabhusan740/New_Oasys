import { useEffect } from "react";

function useSmoothScroll() {
  useEffect(() => {
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;

    const lerp = (a, b, t) => a + (b - a) * t;
    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const onWheel = (e) => {
      e.preventDefault();
      target = Math.max(0, Math.min(target + e.deltaY * 0.9, maxScroll()));
    };

    const loop = () => {
      const diff = target - current;
      if (Math.abs(diff) > 0.05) {
        current += diff * 0.095;
        // scrollTop write is instant — no CSS smooth-scroll interference
        document.documentElement.scrollTop = current;
      } else {
        current = target;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(raf);
    };
  }, []);
}
export default useSmoothScroll;