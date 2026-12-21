"use client";

import GhostFibers, { type GhostFibersProps } from "./GhostFibers";

const defaults: GhostFibersProps = {
  glowColor: "#8b5cf6",
  lineColor: "#dfd1fc",
  secondaryColor: "#6f4ac5",
  gradient: "depth",
  fiberStyle: "lines",
  hoverEffect: "focus",
  layers: 3,
  threads: 35,
  twist: 1.2,
  waves: 0.9,
  volume: 0.7,
  spread: 1,
  scale: 1,
  rotation: 18,
  perspective: 0,
  density: 0.3,
  thickness: 0.65,
  tips: 0,
  foldGlow: 1,
  speed: 0.65,
  flow: 0.4,
  rollSpeed: 0.15,
  depthOfField: 0.4,
  focusDepth: 0,
  particles: 0.5,
  sparkle: 0.35,
  glow: 0.8,
  brightness: 1,
  vignette: 0.15,
  grain: 0,
  intro: true,
  mouseInteraction: false,
  mouseStrength: 0.5,
  pulseOnClick: false,
  lightMode: false,
};

type Props = GhostFibersProps & { wrapperClassName?: string };

/** Fills the nearest positioned parent. Any GhostFibers prop can be overridden. */
const GhostFibersBackground = ({ wrapperClassName = "", ...props }: Props) => (
  // The wrapper handles positioning: .ghost-fibers-container sets position: relative,
  // which can override Tailwind's `absolute` if both sit on the same element.
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${wrapperClassName}`}>
    <GhostFibers {...defaults} {...props} />
  </div>
);

export default GhostFibersBackground;