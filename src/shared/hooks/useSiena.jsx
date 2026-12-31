import { useCallback, useEffect, useRef, useState } from "react";

function useSiena() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const curRef = useRef({ x: 0, y: 0 });
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      curRef.current.x = lerp(curRef.current.x, mouseRef.current.x, 0.055);
      curRef.current.y = lerp(curRef.current.y, mouseRef.current.y, 0.055);
      setSmooth({ x: curRef.current.x, y: curRef.current.y });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const layer = useCallback((depth) => ({
    transform: `translate(${smooth.x * depth}px, ${smooth.y * depth}px)`,
    willChange: 'transform',
    transition: 'transform 0.1s linear',
  }), [smooth]);

  return { mouse: smooth, layer };
}
export default useSiena