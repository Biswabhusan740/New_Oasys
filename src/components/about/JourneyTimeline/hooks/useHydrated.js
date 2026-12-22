import { useEffect, useState } from "react";

/** True only after client hydration — used to gate WebGL work out of SSR. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
