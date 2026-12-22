import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════════════
   CANVAS KEY LEGEND TEXTURE GENERATOR (100% OFFLINE, ZERO CDN)
   - Generates high-resolution 512x512 raster textures for liquid glass keycaps
   - Displays prominent laser-etched label + optional storytelling badge
   - Subtle liquid glass inner frame accent
   - Cached in memory so each keycap texture is created only once
   ══════════════════════════════════════════════════════════════════════════ */

const textureCache = new Map();

export function getKeyLegendTexture(label) {
  const cacheKey = `${label}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey);
  }

  const canvas = document.createElement("canvas");
  const size = 512;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Transparent clear
  ctx.clearRect(0, 0, size, size);

  // If label is empty (e.g. Spacebar), draw an elegant liquid center glow line
  if (!label) {
    ctx.strokeStyle = "rgba(255, 184, 107, 0.75)";
    ctx.lineWidth = 4;
    ctx.shadowColor = "rgba(255, 184, 107, 0.95)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(size * 0.2, size / 2);
    ctx.lineTo(size * 0.8, size / 2);
    ctx.stroke();

    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  // Subtle Liquid Glass Inner Chamfer Line (Ember Gold Glass Accent)
  ctx.strokeStyle = "rgba(255, 205, 150, 0.40)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(28, 28, size - 56, size - 56, 32);
  } else {
    ctx.rect(28, 28, size - 56, size - 56);
  }
  ctx.stroke();

  // Brilliant laser-etched alphabet letter
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const isLong = label.length > 2;
  const fontSize = isLong ? 96 : label.length > 1 ? 124 : 164;
  ctx.font = `900 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Space Grotesk", sans-serif`;

  // First pass: luminous warm glass refraction glow
  ctx.shadowColor = "rgba(255, 200, 140, 0.85)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, size / 2, size / 2);

  // Second pass: 100% solid crisp white core
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, size / 2, size / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}

let underglowTextureCache = null;
export function getUnderglowTexture() {
  if (underglowTextureCache) return underglowTextureCache;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255, 184, 107, 1.0)");
  gradient.addColorStop(0.35, "rgba(255, 145, 45, 0.72)");
  gradient.addColorStop(0.65, "rgba(75, 15, 160, 0.30)");
  gradient.addColorStop(1, "rgba(59, 0, 198, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  underglowTextureCache = texture;
  return texture;
}

