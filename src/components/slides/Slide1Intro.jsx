import { ArrowRight } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';

export default function Slide1Intro({ onNext }) {
  const { eyebrow, image, imageAlt, message, subtext, nextLabel } = RECAP_CONFIG.slide1;

  return (
    <section className="glass-card" aria-labelledby="slide1-heading">
      <p className="slide-eyebrow">{eyebrow}</p>

      <div className="hero-photo-frame">
        <img
          src={image}
          alt={imageAlt}
          className="hero-photo"
          fetchPriority="high"
        />
      </div>

      <h1 id="slide1-heading" className="slide-heading">
        {message}
      </h1>

      <p className="slide-subtitle">{subtext}</p>

      <button
        id="slide1-next-btn"
        type="button"
        className="primary-btn"
        onClick={onNext}
      >
        <span>{nextLabel}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </section>
  );
}
