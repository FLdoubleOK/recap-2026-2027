import { useCallback, useState } from 'react';
import confetti from 'canvas-confetti';
import { MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';
import { useRunawayButton } from '../../hooks/useRunawayButton';

const LUXURY_CONFETTI = ['#e8c798', '#f6dcb8', '#f472a1', '#ffffff', '#d4a668'];

const TEASE_LINES = [
  'จองโต๊ะริมวิวไว้แล้วนะ ปฏิเสธไม่ได้หรอก~',
  'ปุ่มปฏิเสธไม่อยากให้กดเลย หนีไปอีกมุมแล้ว!',
  'คืนส่งท้ายปี 2026 ต้องไปดินเนอร์ด้วยกันสิครับ',
  'ลองกด “ตกลง ไปกันเลย” ดูสิ มีสถานที่รอเซอร์ไพรส์อยู่!',
];

export default function Slide6DinnerInvitation({ onRestart }) {
  const { eyebrow, title, subtitle, details, yesLabel, noLabel, venue } = RECAP_CONFIG.slide6;
  const [accepted, setAccepted] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleDodge = useCallback(() => {
    setDodgeCount((c) => c + 1);
  }, []);

  const {
    arenaRef,
    yesRef,
    noBtnRef,
    pos,
    handleArenaPointerMove,
    handleButtonEscape,
  } = useRunawayButton({
    active: !accepted,
    onDodge: handleDodge,
  });

  const handleAccept = () => {
    setAccepted(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.58 },
        colors: LUXURY_CONFETTI,
      });
    }
  };

  return (
    <section className="glass-card glass-card--luxury" aria-labelledby="slide6-heading">
      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="slide6-heading" className="luxury-heading">
        {title}
      </h1>
      <span className="luxury-divider" aria-hidden="true" />

      {!accepted ? (
        <>
          <p className="slide-subtitle">{subtitle}</p>

          <div className="luxury-meta-grid">
            {details.map((item) => (
              <div key={item.label} className="luxury-meta-item">
                <span className="luxury-meta-item__label">{item.label}</span>
                <span className="luxury-meta-item__value">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="memory-dialog__tease" aria-live="polite">
            {dodgeCount > 0 ? TEASE_LINES[(dodgeCount - 1) % TEASE_LINES.length] : ''}
          </p>

          <div
            ref={arenaRef}
            className="evade-arena evade-arena--luxury"
            onPointerMove={handleArenaPointerMove}
          >
            <div ref={yesRef} className="evade-yes-wrap">
              <button
                id="dinner-yes-btn"
                type="button"
                className="primary-btn"
                onClick={handleAccept}
              >
                <Sparkles size={17} aria-hidden="true" />
                <span>{yesLabel}</span>
              </button>
            </div>

            <button
              ref={noBtnRef}
              id="dinner-no-btn"
              type="button"
              tabIndex={-1}
              className="evade-no-btn"
              style={{
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
              }}
              onPointerEnter={handleButtonEscape}
              onPointerDown={handleButtonEscape}
              onMouseEnter={handleButtonEscape}
              onTouchStart={handleButtonEscape}
              onClick={handleButtonEscape}
              aria-label={noLabel}
            >
              {noLabel}
            </button>
          </div>
        </>
      ) : (
        <div className="venue-reveal" aria-live="polite">
          <div className="venue-photo-frame">
            <img
              src={venue.image}
              alt={venue.imageAlt}
              className="venue-photo"
            />
          </div>

          <h2 className="venue-name">{venue.name}</h2>

          <p className="venue-location">
            <MapPin size={16} aria-hidden="true" />
            <span>{venue.location}</span>
          </p>

          <div className="luxury-meta-grid">
            {details.map((item) => (
              <div key={item.label} className="luxury-meta-item">
                <span className="luxury-meta-item__label">{item.label}</span>
                <span className="luxury-meta-item__value">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="venue-note">{venue.note}</p>

          <button
            id="restart-recap-btn"
            type="button"
            className="secondary-btn"
            onClick={onRestart}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>ย้อนดูความทรงจำอีกครั้ง</span>
          </button>
        </div>
      )}
    </section>
  );
}
