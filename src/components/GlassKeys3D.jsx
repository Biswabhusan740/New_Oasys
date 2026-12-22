import { forwardRef } from "react";
import GlassKeys from "./GlassKeys";

/* ══════════════════════════════════════════════════════════════════════════
   GLASS KEYS 3D — Wrapper around GlassKeys with React Bits Pro Ember Preset
   - Colors: Glass #3b00c6, Light #FFB86B, Background #0A0A0A
   - Preserves all ref methods: pulse(), type(), replay()
   - 100% flicker-free, locked 60 FPS Canvas 2D engine
   - Zero sound, zero external CDNs
   ══════════════════════════════════════════════════════════════════════════ */

export const GlassKeys3D = forwardRef(function GlassKeys3D(props, ref) {
  return (
    <GlassKeys
      ref={ref}
      colors={["#3b00c6", "#FFB86B"]}
      backgroundColor="#0a0a0a"
      size={0.56}
      spacing={0.30}
      stagger={0.00}
      height={0.50}
      taper={0.72}
      radius={0.08}
      bevel={0.050}
      dish={0.040}
      tilt={58}
      angle={34}
      centerX={0.16}
      centerY={0.04}
      ior={1.57}
      dispersion={1.60}
      density={1.00}
      frost={0.51}
      glow={1.00}
      backlight={1.40}
      intensity={1.00}
      lightSpeed={4.0}
      blur={0.80}
      focus={0.50}
      grain={0.30}
      typing={1.00}
      ripples={7.0}
      travel={0.32}
      interactive={true}
      pulse={1.00}
      parallax={1.40}
      legends={true}
      intro={true}
      {...props}
    />
  );
});

export default GlassKeys3D;
