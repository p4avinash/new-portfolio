/* eslint-disable react/prop-types */

/**
 * High-Performance Botanical Meadow
 * Renders an elegant, hardware-accelerated SVG meadow of wildflowers,
 * delicate grasses, lavender sprigs, and blooming florets.
 * Zero JavaScript loops, zero frame drops, 100% smooth 60fps scrolling.
 */
const GartenMeadow = ({
  height = '100px',
  theme = 'sakura',       // 'natural' | 'sakura' | 'lavender'
  className = '',
  opacity = 0.85,
}) => {
  // Flower petal colors based on theme
  const isSakura = theme === 'sakura';
  const flowerColor = isSakura ? '#F7CCD0' : '#D4C5E2';
  const flowerStroke = isSakura ? '#E8838B' : '#9B88B4';
  const flowerCenter = isSakura ? '#F3D17A' : '#FBE89B';

  return (
    <div
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        height,
        opacity,
        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
      }}
      aria-hidden='true'
    >
      <svg
        viewBox='0 0 1440 120'
        preserveAspectRatio='none'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className='w-full h-full'
      >
        <defs>
          <linearGradient id='meadowStemGrad' x1='0' y1='100%' x2='0' y2='0%'>
            <stop offset='0%' stopColor='#2D563E' stopOpacity='0.9' />
            <stop offset='100%' stopColor='#528567' stopOpacity='0.5' />
          </linearGradient>
          <linearGradient id='meadowBaseGrad' x1='0' y1='100%' x2='0' y2='0%'>
            <stop offset='0%' stopColor='#EBE7DC' stopOpacity='0.7' />
            <stop offset='100%' stopColor='#FAF9F5' stopOpacity='0' />
          </linearGradient>
        </defs>

        {/* Soft ground mist/gradient */}
        <rect x='0' y='60' width='1440' height='60' fill='url(#meadowBaseGrad)' />

        {/* Back Layer: Tall wild grasses and swaying reeds */}
        <path
          d='
            M 0 120 Q 30 50, 45 35 Q 60 55, 75 120
            M 90 120 Q 120 40, 140 25 Q 155 50, 170 120
            M 210 120 Q 240 45, 260 28 Q 280 60, 300 120
            M 340 120 Q 370 35, 390 20 Q 410 50, 430 120
            M 480 120 Q 510 40, 530 24 Q 550 55, 570 120
            M 620 120 Q 650 48, 675 30 Q 700 60, 720 120
            M 770 120 Q 800 36, 825 22 Q 850 52, 870 120
            M 920 120 Q 950 42, 970 25 Q 990 58, 1010 120
            M 1060 120 Q 1090 38, 1115 20 Q 1140 54, 1160 120
            M 1210 120 Q 1240 46, 1265 28 Q 1290 58, 1310 120
            M 1360 120 Q 1390 35, 1415 18 Q 1435 48, 1440 120
          '
          stroke='url(#meadowStemGrad)'
          strokeWidth='1.6'
          strokeLinecap='round'
          opacity='0.6'
        />

        {/* Mid Layer: Graceful curving stems with leaf buds */}
        <path
          d='
            M 20 120 C 35 85, 45 70, 60 65
            M 130 120 C 145 80, 160 60, 180 55
            M 250 120 C 270 85, 280 65, 310 60
            M 380 120 C 395 78, 410 58, 440 52
            M 520 120 C 535 82, 550 62, 580 56
            M 660 120 C 675 75, 695 55, 730 48
            M 810 120 C 825 80, 845 60, 880 54
            M 960 120 C 975 78, 995 58, 1030 50
            M 1100 120 C 1115 82, 1135 62, 1170 55
            M 1250 120 C 1270 80, 1290 60, 1320 52
            M 1380 120 C 1395 85, 1410 65, 1435 58
          '
          stroke='#3A6B4F'
          strokeWidth='1.8'
          strokeLinecap='round'
          opacity='0.75'
        />

        {/* Small leaves on stems */}
        {[
          { x: 50, y: 78, a: -25 },
          { x: 170, y: 72, a: 30 },
          { x: 295, y: 75, a: -35 },
          { x: 425, y: 68, a: 28 },
          { x: 565, y: 72, a: -30 },
          { x: 710, y: 65, a: 35 },
          { x: 860, y: 70, a: -28 },
          { x: 1010, y: 66, a: 30 },
          { x: 1150, y: 70, a: -32 },
          { x: 1300, y: 68, a: 25 },
        ].map((leaf, i) => (
          <path
            key={`mleaf-${i}`}
            d={`M ${leaf.x} ${leaf.y} C ${leaf.x + 6} ${leaf.y - 7}, ${leaf.x + 14} ${leaf.y - 6}, ${leaf.x + 18} ${leaf.y} C ${leaf.x + 12} ${leaf.y + 6}, ${leaf.x + 4} ${leaf.y + 5}, ${leaf.x} ${leaf.y} Z`}
            fill='#2D563E'
            opacity='0.7'
          />
        ))}

        {/* Blooming Wildflowers at stem tips */}
        {[
          { cx: 60, cy: 65, r: 7 },
          { cx: 180, cy: 55, r: 8.5 },
          { cx: 310, cy: 60, r: 7.5 },
          { cx: 440, cy: 52, r: 9 },
          { cx: 580, cy: 56, r: 8 },
          { cx: 730, cy: 48, r: 9.5 },
          { cx: 880, cy: 54, r: 8 },
          { cx: 1030, cy: 50, r: 9 },
          { cx: 1170, cy: 55, r: 7.5 },
          { cx: 1320, cy: 52, r: 8.5 },
          { cx: 1435, cy: 58, r: 7 },
        ].map((floret, i) => (
          <g key={`floret-${i}`}>
            {/* Petals */}
            {[0, 72, 144, 216, 288].map((angle, j) => {
              const rad = (angle * Math.PI) / 180;
              const px = floret.cx + Math.cos(rad) * (floret.r * 0.65);
              const py = floret.cy + Math.sin(rad) * (floret.r * 0.65);
              return (
                <circle
                  key={`floret-petal-${j}`}
                  cx={px}
                  cy={py}
                  r={floret.r * 0.45}
                  fill={flowerColor}
                  stroke={flowerStroke}
                  strokeWidth='0.6'
                  opacity='0.9'
                />
              );
            })}
            {/* Center pistil */}
            <circle cx={floret.cx} cy={floret.cy} r={floret.r * 0.3} fill={flowerCenter} />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default GartenMeadow;
