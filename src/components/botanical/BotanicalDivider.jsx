/* eslint-disable react/prop-types */

const BotanicalDivider = ({ className = '', blossomColor = 'rose' }) => {
  const petals = blossomColor === 'lavender' ? '#9B88B4' : '#E8838B';
  const petalLight = blossomColor === 'lavender' ? '#D4C5E2' : '#F7CCD0';

  return (
    <div
      className={`relative w-full overflow-hidden pointer-events-none select-none py-1.5 flex justify-center items-center ${className}`}
      aria-hidden='true'
    >
      <svg
        viewBox='0 0 1200 36'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className='w-full max-w-6xl h-8 opacity-75'
        preserveAspectRatio='none'
      >
        {/* Main curved vine stem */}
        <path
          d='M 0 18 C 150 26, 300 10, 450 18 C 600 26, 750 10, 900 18 C 1050 26, 1150 12, 1200 18'
          stroke='#3A6B4F'
          strokeWidth='2'
          strokeLinecap='round'
        />
        <path
          d='M 0 18 C 150 26, 300 10, 450 18 C 600 26, 750 10, 900 18 C 1050 26, 1150 12, 1200 18'
          stroke='#528567'
          strokeWidth='0.8'
          strokeLinecap='round'
        />

        {/* Leaves along vine */}
        {[
          { x: 120, y: 22, angle: 30 },
          { x: 280, y: 13, angle: -35 },
          { x: 420, y: 20, angle: 25 },
          { x: 580, y: 14, angle: -30 },
          { x: 740, y: 22, angle: 35 },
          { x: 880, y: 13, angle: -25 },
          { x: 1040, y: 21, angle: 30 },
        ].map((leaf, i) => (
          <g key={`leaf-${i}`} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.angle})`}>
            <path
              d='M 0 0 C 6 -8, 16 -9, 22 0 C 16 8, 6 7, 0 0 Z'
              fill='#2D563E'
              stroke='#4E8362'
              strokeWidth='0.6'
            />
          </g>
        ))}

        {/* Small Blooming Flowers along the vine */}
        {[
          { x: 200, y: 20, size: 8 },
          { x: 500, y: 21, size: 9 },
          { x: 800, y: 15, size: 8.5 },
          { x: 1100, y: 19, size: 8 },
        ].map((flower, i) => (
          <g key={`flower-${i}`} transform={`translate(${flower.x}, ${flower.y})`}>
            {[0, 72, 144, 216, 288].map((angle, j) => (
              <circle
                key={`petal-${j}`}
                cx={Math.cos((angle * Math.PI) / 180) * (flower.size * 0.55)}
                cy={Math.sin((angle * Math.PI) / 180) * (flower.size * 0.55)}
                r={flower.size * 0.35}
                fill={petalLight}
                stroke={petals}
                strokeWidth='0.4'
              />
            ))}
            <circle cx='0' cy='0' r={flower.size * 0.28} fill='#F3D17A' />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default BotanicalDivider;

