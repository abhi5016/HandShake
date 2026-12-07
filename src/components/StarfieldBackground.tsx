import React from 'react';
import { useUniverse } from '../hooks/useUniverse';

const AMBIENT_STARS = [
  { id: 1, x: 8, y: 14, size: 2.2, delay: '0s', color: '#FAF7FF' },
  { id: 2, x: 18, y: 28, size: 1.6, delay: '1.1s', color: '#C4A7E7' },
  { id: 3, x: 26, y: 9, size: 2.0, delay: '2.3s', color: '#FFF5E9' },
  { id: 4, x: 37, y: 19, size: 1.4, delay: '0.7s', color: '#F4A7BB' },
  { id: 5, x: 49, y: 11, size: 2.5, delay: '1.8s', color: '#FFF5E9' },
  { id: 6, x: 63, y: 16, size: 1.8, delay: '2.9s', color: '#C4A7E7' },
  { id: 7, x: 76, y: 8, size: 2.1, delay: '0.4s', color: '#D8A47F' },
  { id: 8, x: 89, y: 21, size: 1.7, delay: '1.5s', color: '#FAF7FF' },
  { id: 9, x: 12, y: 54, size: 1.9, delay: '2.6s', color: '#F4A7BB' },
  { id: 10, x: 24, y: 74, size: 2.3, delay: '0.9s', color: '#FFF5E9' },
  { id: 11, x: 42, y: 66, size: 1.5, delay: '1.9s', color: '#C4A7E7' },
  { id: 12, x: 58, y: 81, size: 2.2, delay: '3.1s', color: '#D8A47F' },
  { id: 13, x: 72, y: 58, size: 1.6, delay: '0.3s', color: '#FAF7FF' },
  { id: 14, x: 86, y: 44, size: 2.0, delay: '1.4s', color: '#F4A7BB' },
  { id: 15, x: 92, y: 78, size: 1.8, delay: '2.2s', color: '#FFF5E9' },
  { id: 16, x: 32, y: 89, size: 1.6, delay: '1.0s', color: '#C4A7E7' },
];

export const StarfieldBackground: React.FC = () => {
  const { reducedMotion } = useUniverse();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B1026]"
    >
      <img
        src="/images/celestial-backdrop.jpg"
        alt=""
        className="h-full w-full object-cover opacity-50"
        loading="eager"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(196, 167, 231, 0.14), transparent 44%), radial-gradient(circle at 84% 72%, rgba(244, 167, 187, 0.12), transparent 46%), linear-gradient(180deg, rgba(11, 16, 38, 0.42) 0%, rgba(11, 16, 38, 0.68) 65%, rgba(11, 16, 38, 0.85) 100%)',
        }}
      />

      {AMBIENT_STARS.map((star) => (
        <span
          key={star.id}
          className={reducedMotion ? 'absolute rounded-full opacity-75' : 'animate-star-twinkle absolute rounded-full'}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size * 2}px`,
            height: `${star.size * 2}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 5}px ${star.color}`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
};
