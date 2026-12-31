
export const JOURNEY_SCROLL_HEIGHT = 760;

export const JOURNEY_START = 0.06;
export const JOURNEY_END = 0.94;

export const PREMIUM_EASE = [0.16, 1, 0.3, 1];

export const FONT_STACK =
  "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";

export const CONNECTOR_PORT_GAP = 16;

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
