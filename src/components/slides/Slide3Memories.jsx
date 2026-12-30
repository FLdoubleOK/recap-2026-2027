import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';
import { useRunawayButton } from '../../hooks/useRunawayButton';
import { closeDialogSmoothly } from '../../utils/dialogTransition';

export default function Slide3Memories({ onNext }) {
  const { eyebrow, title, subtitle, memories, nextLabel, modal } = RECAP_CONFIG.slide3;
  const dialogRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleDodge = useCallback(() => {
    setDodgeCount((count) => count + 1);
  }, []);

  const {
    arenaRef,
    yesRef,
    noBtnRef,
    pos,
    placeInitially,
    handleArenaPointerMove,
    handleButtonEscape,
  } = useRunawayButton({
    active: modalOpen,
    onDodge: handleDodge,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event) => {
      event.preventDefault();
      closeDialogSmoothly(dialog).then(() => setModalOpen(false));
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, []);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setDodgeCount(0);
    dialog.showModal();
    setModalOpen(true);
    requestAnimationFrame(() => {
      placeInitially();
    });
  };

  const handleYes = async () => {
    const dialog = dialogRef.current;
    if (dialog) {
      await closeDialogSmoothly(dialog);
    }
    setModalOpen(false);
    onNext();
  };

  const teaseText =
    dodgeCount > 0
      ? modal.teaseMessages[(dodgeCount - 1) % modal.teaseMessages.length]
      : '';

  return (
    <section className="glass-card glass-card--wide" aria-labelledby="slide3-heading">
      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="slide3-heading" className="slide-heading">
        {title}
      </h1>
      <p className="slide-subtitle">{subtitle}</p>

      <div className="timeline-wrapper">
        <ol className="timeline-list">
          {memories.map((item, idx) => {
            const sideClass = idx % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right';
            return (
              <li key={item.id} className={`timeline-item ${sideClass}`}>
                <div className="timeline-node" aria-hidden="true">
                  <Heart size={16} fill="currentColor" strokeWidth={1.7} />
                </div>

                <article className="timeline-card">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="timeline-card__media"
                  />
                  <div className="timeline-card__meta">
                    <span className="timeline-card__chapter">{item.badge}</span>
                    <time className="timeline-card__date">{item.date}</time>
                  </div>
                  <h2 className="timeline-card__title">{item.title}</h2>
                  <p className="timeline-card__desc">{item.description}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <button
        id="slide3-next-btn"
        type="button"
        className="primary-btn"
        onClick={openModal}
      >
        <span>{nextLabel}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="memories-continue-dialog"
        className="memory-dialog"
        aria-labelledby="memory-dialog-title"
      >
        <div className="memory-dialog__inner">
          <p className="slide-eyebrow">NEXT CHAPTER • 2027</p>
          <h2 id="memory-dialog-title" className="memory-dialog__title">
            {modal.title}
          </h2>
          <p className="memory-dialog__subtitle">{modal.subtitle}</p>

          <p className="memory-dialog__tease" aria-live="polite">
            {teaseText}
          </p>

          <div
            ref={arenaRef}
            className="evade-arena"
            onPointerMove={handleArenaPointerMove}
          >
            <div ref={yesRef} className="evade-yes-wrap">
              <button
                id="modal-yes-btn"
                type="button"
                className="primary-btn"
                onClick={handleYes}
              >
                <span>{modal.yesLabel}</span>
                <Heart size={16} fill="currentColor" aria-hidden="true" />
              </button>
            </div>

            <button
              ref={noBtnRef}
              id="modal-no-btn"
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
              aria-label={modal.noLabel}
            >
              {modal.noLabel}
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
