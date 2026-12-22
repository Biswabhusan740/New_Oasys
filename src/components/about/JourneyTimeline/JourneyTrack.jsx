import {
  motion,
  useMotionValueEvent,
  useTransform,
  MotionValue,
} from "motion/react";
import { useMemo, useState } from "react";
import { buildPath, nodeProgress, nodeX, pointAt, SVG_H, yAt } from "./pathGeometry";
import { OrbStage } from "./OrbStage";
import { useMilestoneActive } from "./hooks/useMilestoneActive";



function TrackNode({
  index,
  progress,
  at,
}) {
  const active = useMilestoneActive(progress, at);
  const x = nodeX(index);
  const y = yAt(x);

  return (
    <g>
      {active ? (
        <motion.circle
          cx={x}
          cy={y}
          r={12}
          fill="none"
          stroke="#60a5fa"
          strokeWidth={2}
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: [0.4, 3.2], opacity: [0.85, 0] }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ) : null}
      <motion.circle
        cx={x}
        cy={y}
        r={16}
        fill="#60a5fa"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: active ? 0.18 : 0, scale: active ? 1 : 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
      <motion.circle
        cx={x}
        cy={y}
        r={7.5}
        fill="url(#journeyOrbFill)"
        filter="url(#journeyGlow)"
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.2 }}
        transition={{ duration: 0.55, ease: "backOut" }}
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
    </g>
  );
}

/** Horizontal spline the orb draws as it travels. */
export function JourneyTrack({ count, progress }) {
  const { d, pts, width } = useMemo(() => buildPath(count), [count]);
  const nodes = useMemo(
    () => Array.from({ length: count }, (_, i) => nodeProgress(pts, i)),
    [pts, count],
  );

  const smooth = progress;

  const orbX = useTransform(smooth, (p) => pointAt(pts, p).x);
  const orbY = useTransform(smooth, (p) => pointAt(pts, p).y);
  const cometOffset = useTransform(smooth, (p) => Math.max(0, p - 0.05));
  const trailOffset = useTransform(smooth, (p) => Math.max(0, p - 0.16));

  const [energy, setEnergy] = useState(0);
  useMotionValueEvent(smooth, "change", (v) => {
    const near = nodes.reduce((m, n) => Math.min(m, Math.abs(n - v)), 1);
    const e = Math.max(0, 1 - near / 0.035);
    setEnergy((prev) => (Math.abs(prev - e) > 0.05 ? e : prev));
  });

  return (
    <div className="journey__trackStage" style={{ width, height: SVG_H }}>
      <svg
        className="journey__track"
        width={width}
        height={SVG_H}
        viewBox={`0 0 ${width} ${SVG_H}`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="journeyStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="45%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
          <filter id="journeyGlow" x="-70%" y="-25%" width="240%" height="150%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="journeyComet" x="-90%" y="-30%" width="280%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <radialGradient id="journeyOrbFill">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>

        {/* drawn path (exists only behind the orb) */}
        <motion.path
          d={d}
          stroke="url(#journeyStroke)"
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeOpacity={1}
          style={{ pathLength: smooth }}
        />

        {/* soft glowing afterglow */}
        <motion.path
          d={d}
          stroke="#60a5fa"
          strokeWidth={8}
          strokeLinecap="round"
          filter="url(#journeyComet)"
          style={{ pathLength: 0.16, pathOffset: trailOffset, opacity: 0.35 }}
        />

        {/* bright comet ribbon right behind the orb */}
        <motion.path
          d={d}
          stroke="#ffffff"
          strokeWidth={4.5}
          strokeLinecap="round"
          filter="url(#journeyGlow)"
          style={{ pathLength: 0.05, pathOffset: cometOffset, opacity: 0.9 }}
        />

        {nodes.map((at, i) => (
          <TrackNode key={i} index={i} progress={smooth} at={at} />
        ))}
      </svg>

      <OrbStage x={orbX} y={orbY} energy={energy} />
    </div>
  );
}
