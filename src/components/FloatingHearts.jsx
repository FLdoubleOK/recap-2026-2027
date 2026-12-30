/**
 * Continuous floating heart particles in 3 sizes (sm, md, lg) across all slides.
 */

const HEART_PARTICLES = [
  // Small hearts (sm)
  { id: 1, size: 'sm', x: '7%', duration: '13s', delay: '-2s', drift: '18px', rot: '-12deg', opacity: 0.42, staticY: '14%', color: 'rgba(244, 114, 161, 0.45)', luxury: 'rgba(232, 199, 152, 0.28)' },
  { id: 2, size: 'sm', x: '22%', duration: '15s', delay: '-9s', drift: '-22px', rot: '14deg', opacity: 0.36, staticY: '66%', color: 'rgba(249, 148, 185, 0.5)', luxury: 'rgba(229, 163, 188, 0.24)' },
  { id: 3, size: 'sm', x: '44%', duration: '12s', delay: '-5s', drift: '16px', rot: '-8deg', opacity: 0.38, staticY: '28%', color: 'rgba(224, 87, 136, 0.36)', luxury: 'rgba(232, 199, 152, 0.24)' },
  { id: 4, size: 'sm', x: '68%', duration: '14.5s', delay: '-11s', drift: '-18px', rot: '10deg', opacity: 0.4, staticY: '82%', color: 'rgba(244, 114, 161, 0.42)', luxury: 'rgba(229, 163, 188, 0.22)' },
  { id: 5, size: 'sm', x: '89%', duration: '13.5s', delay: '-3.5s', drift: '-14px', rot: '-14deg', opacity: 0.38, staticY: '36%', color: 'rgba(255, 133, 179, 0.44)', luxury: 'rgba(232, 199, 152, 0.26)' },
  { id: 6, size: 'sm', x: '56%', duration: '16s', delay: '-1s', drift: '20px', rot: '11deg', opacity: 0.34, staticY: '52%', color: 'rgba(244, 114, 161, 0.38)', luxury: 'rgba(232, 199, 152, 0.22)' },

  // Medium hearts (md)
  { id: 7, size: 'md', x: '13%', duration: '17s', delay: '-6s', drift: '26px', rot: '12deg', opacity: 0.34, staticY: '42%', color: 'rgba(244, 114, 161, 0.36)', luxury: 'rgba(232, 199, 152, 0.2)' },
  { id: 8, size: 'md', x: '34%', duration: '19s', delay: '-13s', drift: '-24px', rot: '-10deg', opacity: 0.32, staticY: '74%', color: 'rgba(250, 154, 189, 0.42)', luxury: 'rgba(229, 163, 188, 0.2)' },
  { id: 9, size: 'md', x: '52%', duration: '16.5s', delay: '-4s', drift: '22px', rot: '8deg', opacity: 0.3, staticY: '18%', color: 'rgba(232, 102, 148, 0.32)', luxury: 'rgba(232, 199, 152, 0.18)' },
  { id: 10, size: 'md', x: '76%', duration: '18s', delay: '-8.5s', drift: '-26px', rot: '-15deg', opacity: 0.34, staticY: '60%', color: 'rgba(244, 114, 161, 0.36)', luxury: 'rgba(232, 199, 152, 0.22)' },
  { id: 11, size: 'md', x: '93%', duration: '17.5s', delay: '-14s', drift: '-18px', rot: '9deg', opacity: 0.3, staticY: '15%', color: 'rgba(250, 154, 189, 0.4)', luxury: 'rgba(229, 163, 188, 0.18)' },

  // Large hearts (lg)
  { id: 12, size: 'lg', x: '5%', duration: '23s', delay: '-10s', drift: '30px', rot: '-8deg', opacity: 0.24, staticY: '78%', color: 'rgba(246, 134, 174, 0.3)', luxury: 'rgba(232, 199, 152, 0.14)' },
  { id: 13, size: 'lg', x: '28%', duration: '25s', delay: '-3s', drift: '-28px', rot: '10deg', opacity: 0.22, staticY: '24%', color: 'rgba(255, 163, 196, 0.34)', luxury: 'rgba(229, 163, 188, 0.14)' },
  { id: 14, size: 'lg', x: '62%', duration: '22s', delay: '-16s', drift: '28px', rot: '-11deg', opacity: 0.24, staticY: '48%', color: 'rgba(244, 114, 161, 0.26)', luxury: 'rgba(232, 199, 152, 0.14)' },
  { id: 15, size: 'lg', x: '84%', duration: '24s', delay: '-7s', drift: '-30px', rot: '9deg', opacity: 0.22, staticY: '84%', color: 'rgba(250, 154, 189, 0.3)', luxury: 'rgba(232, 199, 152, 0.15)' },
];

export default function FloatingHearts({ paused = false }) {
  return (
    <div
      className={`hearts-layer ${paused ? 'hearts-layer--paused' : ''}`}
      aria-hidden="true"
    >
      {HEART_PARTICLES.map((heart) => (
        <svg
          key={heart.id}
          viewBox="0 0 24 24"
          className={`floating-heart floating-heart--${heart.size}`}
          style={{
            '--heart-x': heart.x,
            '--heart-duration': heart.duration,
            '--heart-delay': heart.delay,
            '--heart-drift': heart.drift,
            '--heart-rot': heart.rot,
            '--heart-opacity': heart.opacity,
            '--heart-static-y': heart.staticY,
            '--heart-color': heart.color,
            '--heart-luxury-color': heart.luxury,
          }}
        >
          <path
            fill="currentColor"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      ))}
    </div>
  );
}
