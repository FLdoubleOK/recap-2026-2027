import { ArrowRight } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';

export default function Slide2IntroTwo({ onNext }) {
  const { eyebrow, image, imageAlt, message, subtext, nextLabel } = RECAP_CONFIG.slide2;

  return (
    <section className="glass-card" aria-labelledby="slide2-heading">
      <p className="slide-eyebrow">{eyebrow}</p>

      <div className="hero-photo-frame">
        <img
          src={image}
          alt={imageAlt}
          className="hero-photo"
        />
      </div>

      <h1 id="slide2-heading" className="slide-heading">
        {message}
      </h1>

      <p className="slide-subtitle">{subtext}</p>

      <button
        id="slide2-next-btn"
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
