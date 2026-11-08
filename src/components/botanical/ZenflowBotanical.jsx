/* eslint-disable react/prop-types */
import { ZEN_PALETTES, ZEN_GREENS } from './zenflowTheme';

/**
 * ZenSakura: Sculpted Botanical Blossom (Cherry Blossom / Wild Rose)
 * Inspired by zenflow.manishbisht.com & type.garden
 */
export const ZenSakura = ({ cx = 0, cy = 0, scale = 1, color = 'rose', rotate = 0 }) => {
  const p = ZEN_PALETTES[color] || ZEN_PALETTES.rose;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* Green Calyx / Sepals under the flower */}
      {[18, 90, 162, 234, 306].map((a, i) => (
        <path
          key={`sepal-${i}`}
          d='M 0 0 C -2.5 -5, -3 -10, 0 -13 C 3 -10, 2.5 -5, 0 0 Z'
          fill={ZEN_GREENS.leafDark}
          stroke={ZEN_GREENS.stemLight}
          strokeWidth='0.5'
          transform={`rotate(${a})`}
        />
      ))}

      {/* Layer 1: Outer Sculpted Petals (5 petals) */}
      {[0, 72, 144, 216, 288].map((a, i) => (
        <path
          key={`outer-${i}`}
          d='M 0 0 C -4.5 -6, -8 -13, -3 -18 C 0 -20.5, 3 -20.5, 6 -18 C 11 -13, 7.5 -6, 0 0 Z'
          fill={p.outerPetal}
          stroke={p.outerStroke}
          strokeWidth='0.7'
          strokeLinejoin='round'
          transform={`rotate(${a})`}
        />
      ))}

      {/* Layer 2: Inner Opening Petals (5 petals, offset by 36 deg) */}
      {[36, 108, 180, 252, 324].map((a, i) => (
        <path
          key={`inner-${i}`}
          d='M 0 0 C -3.5 -4.5, -6 -10, -2 -14 C 0 -16, 2.5 -16, 4.5 -14 C 8 -10, 5.5 -4.5, 0 0 Z'
          fill={p.innerPetal}
          stroke={p.innerStroke}
          strokeWidth='0.6'
          strokeLinejoin='round'
          transform={`rotate(${a})`}
          opacity='0.95'
        />
      ))}

      {/* Center Golden Seed Core */}
      <circle cx='0' cy='0' r='5' fill={p.center} stroke={p.stamen} strokeWidth='0.5' />

      {/* Radiating Pollen Stamens */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const sx = Math.cos(rad) * 3.4;
        const sy = Math.sin(rad) * 3.4;
        return (
          <circle
            key={`stamen-${i}`}
            cx={sx}
            cy={sy}
            r='0.9'
            fill={p.stamen}
          />
        );
      })}

      {/* Delicate Dewdrop Highlight */}
      <circle cx='-1.5' cy='-1.5' r='1.2' fill='#FFFFFF' opacity='0.85' />
    </g>
  );
};

/**
 * ZenDaisy: Radiant Cosmos / Daisy Blossom
 * Inspired by zenflow.manishbisht.com & type.garden
 */
export const ZenDaisy = ({ cx = 0, cy = 0, scale = 1, color = 'jasmine', rotate = 0 }) => {
  const p = ZEN_PALETTES[color] || ZEN_PALETTES.jasmine;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* 8 Elongated Slender Petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <path
          key={`daisy-${i}`}
          d='M 0 0 C -2.2 -6, -3.2 -14, 0 -18 C 3.2 -14, 2.2 -6, 0 0 Z'
          fill={p.outerPetal}
          stroke={p.outerStroke}
          strokeWidth='0.6'
          transform={`rotate(${a})`}
        />
      ))}

      {/* Prominent Golden Disc Core */}
      <circle cx='0' cy='0' r='5.5' fill={p.center} stroke={p.stamen} strokeWidth='0.6' />
      <circle cx='0' cy='0' r='2.8' fill={p.stamen} opacity='0.4' />

      {/* Florets texture */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a, i) => {
        const rad = (a * Math.PI) / 180;
        return (
          <circle
            key={`floret-${i}`}
            cx={Math.cos(rad) * 3.6}
            cy={Math.sin(rad) * 3.6}
            r='0.7'
            fill={p.stamen}
          />
        );
      })}
    </g>
  );
};

/**
 * ZenBud: Closed Botanical Flower Bud perched on a stem
 */
export const ZenBud = ({ cx = 0, cy = 0, scale = 1, color = 'rose', rotate = 0 }) => {
  const p = ZEN_PALETTES[color] || ZEN_PALETTES.rose;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* Peeking petal tip */}
      <path
        d='M 0 0 C -2 -4, -2.5 -9, 0 -13 C 2.5 -9, 2 -4, 0 0 Z'
        fill={p.innerPetal}
        stroke={p.outerStroke}
        strokeWidth='0.6'
      />
      {/* Clasping green sepals */}
      <path
        d='M 0 0 C -3.5 -3, -4.5 -7, -2.5 -10 C -1 -5, 0 -2, 0 0 Z'
        fill={ZEN_GREENS.leafDark}
        stroke={ZEN_GREENS.stemDark}
        strokeWidth='0.5'
      />
      <path
        d='M 0 0 C 3.5 -3, 4.5 -7, 2.5 -10 C 1 -5, 0 -2, 0 0 Z'
        fill={ZEN_GREENS.leafLight}
        stroke={ZEN_GREENS.stemDark}
        strokeWidth='0.5'
      />
      {/* Stem base attachment */}
      <circle cx='0' cy='0' r='1.5' fill={ZEN_GREENS.stemDark} />
    </g>
  );
};

/**
 * ZenLeaf: Sculpted Botanical Leaf with realistic midrib & lateral veins
 */
export const ZenLeaf = ({ cx = 0, cy = 0, scale = 1, rotate = 0 }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
    {/* Leaf Body */}
    <path
      d='M 0 0 C 4.5 -6, 14 -8, 22 -2 C 16 6, 6 6, 0 0 Z'
      fill={ZEN_GREENS.leafDark}
      stroke={ZEN_GREENS.stemLight}
      strokeWidth='0.6'
      strokeLinejoin='round'
    />
    {/* Inner Leaf Highlight Curve */}
    <path
      d='M 1.5 0.5 C 5 -4, 12 -5.5, 18 -1.5'
      fill='none'
      stroke={ZEN_GREENS.leafLight}
      strokeWidth='0.6'
      strokeLinecap='round'
    />
    {/* Midrib central vein */}
    <path
      d='M 0 0 C 6 -1, 13 -1.5, 20 -2'
      fill='none'
      stroke={ZEN_GREENS.leafVein}
      strokeWidth='0.5'
      strokeLinecap='round'
    />
  </g>
);

/**
 * ZenTendril: Delicate Curled Tendril Curlicue
 * Typical of climbing vines in Zenflow and Type Garden
 */
export const ZenTendril = ({ cx = 0, cy = 0, scale = 1, rotate = 0 }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
    <path
      d='M 0 0 C 4 -3, 8 -5, 12 -3 C 15 -1, 16 3, 13 5 C 10 7, 7 5, 8 3 C 9 1, 11 2, 11.5 3'
      fill='none'
      stroke={ZEN_GREENS.stemLight}
      strokeWidth='1.1'
      strokeLinecap='round'
    />
  </g>
);
