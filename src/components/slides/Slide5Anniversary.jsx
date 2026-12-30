import { useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, UtensilsCrossed } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';

const CONFETTI_COLORS = ['#f472a1', '#ffb3d1', '#ffd6e7', '#f5c78e', '#ffffff'];

export default function Slide5Anniversary({ onNext }) {
  const { eyebrow, title, image, imageAlt, message, subtext, ctaLabel } = RECAP_CONFIG.slide5;

  const launchCelebration = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 75,
      spread: 74,
      origin: { y: 0.62 },
      colors: CONFETTI_COLORS,
    });

    setTimeout(() => {
      confetti({
        particleCount: 42,
        angle: 60,
        spread: 58,
        origin: { x: 0.1, y: 0.68 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        particleCount: 42,
        angle: 120,
        spread: 58,
        origin: { x: 0.9, y: 0.68 },
        colors: CONFETTI_COLORS,
      });
    }, 320);
  }, []);

  useEffect(() => {
    const timer = setTimeout(launchCelebration, 220);
    return () => clearTimeout(timer);
  }, [launchCelebration]);

  return (
    <section className="glass-card" aria-labelledby="slide5-heading">
      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="slide5-heading" className="slide-heading">
        {title}
      </h1>

      <div className="hero-photo-frame">
        <img
          src={image}
          alt={imageAlt}
          className="hero-photo"
        />
      </div>

      <p className="anniversary-love-text">{message}</p>
      <p className="slide-subtitle">{subtext}</p>

      <div className="anniversary-actions">
        <button
          id="slide5-confetti-btn"
          type="button"
          className="secondary-btn"
          onClick={launchCelebration}
        >
          <Sparkles size={16} aria-hidden="true" />
          <span>จุดพลุฉลองอีกที</span>
        </button>

        <button
          id="slide5-next-btn"
          type="button"
          className="primary-btn"
          onClick={onNext}
        >
          <UtensilsCrossed size={17} aria-hidden="true" />
          <span>{ctaLabel}</span>
        </button>
      </div>
    </section>
  );
}
