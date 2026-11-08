/* eslint-disable react/prop-types */
import { ZenSakura, ZenDaisy, ZenLeaf, ZenTendril } from './ZenflowBotanical';
import { ZEN_GREENS } from './zenflowTheme';

const BotanicalDivider = ({ className = '', blossomColor = 'rose' }) => {
  return (
    <div
      className={`relative w-full overflow-hidden pointer-events-none select-none py-2 flex justify-center items-center ${className}`}
      aria-hidden='true'
    >
      <svg
        viewBox='0 0 1200 40'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className='w-full max-w-6xl h-9 opacity-80'
        preserveAspectRatio='none'
      >
        {/* Main sinuous vine stem */}
        <path
          d='M 0 20 C 150 28, 300 12, 450 20 C 600 28, 750 12, 900 20 C 1050 28, 1150 14, 1200 20'
          stroke={ZEN_GREENS.stemDark}
          strokeWidth='2'
          strokeLinecap='round'
        />
        <path
          d='M 0 20 C 150 28, 300 12, 450 20 C 600 28, 750 12, 900 20 C 1050 28, 1150 14, 1200 20'
          stroke={ZEN_GREENS.stemLight}
          strokeWidth='0.8'
          strokeLinecap='round'
        />

        {/* Coiled Tendril Curlicues */}
        <ZenTendril cx={320} cy={16} scale={0.7} rotate={-35} />
        <ZenTendril cx={680} cy={22} scale={0.7} rotate={145} />
        <ZenTendril cx={960} cy={16} scale={0.7} rotate={-25} />

        {/* Sculpted ZenLeaf foliage along the vine */}
        {[
          { x: 120, y: 24, angle: 30 },
          { x: 260, y: 15, angle: -35 },
          { x: 420, y: 22, angle: 25 },
          { x: 580, y: 16, angle: -30 },
          { x: 740, y: 24, angle: 35 },
          { x: 880, y: 15, angle: -25 },
          { x: 1040, y: 23, angle: 30 },
        ].map((leaf, i) => (
          <ZenLeaf key={`leaf-${i}`} cx={leaf.x} cy={leaf.y} scale={0.65} rotate={leaf.angle} />
        ))}

        {/* Zenflow Blooming Blossoms along the vine */}
        <ZenSakura cx={200} cy={22} scale={0.52} color={blossomColor} />
        <ZenDaisy cx={500} cy={23} scale={0.46} color='jasmine' />
        <ZenSakura cx={800} cy={17} scale={0.5} color='sakura' />
        <ZenDaisy cx={1100} cy={21} scale={0.46} color='jasmine' />
      </svg>
    </div>
  );
};

export default BotanicalDivider;
