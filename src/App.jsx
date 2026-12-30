import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { RECAP_CONFIG } from './config/recapData';
import GlobalLoader from './components/GlobalLoader';
import FloatingHearts from './components/FloatingHearts';
import Slide0Login from './components/slides/Slide0Login';
import Slide1Intro from './components/slides/Slide1Intro';
import Slide2IntroTwo from './components/slides/Slide2IntroTwo';
import Slide3Memories from './components/slides/Slide3Memories';
import Slide4Appreciation from './components/slides/Slide4Appreciation';
import Slide5Anniversary from './components/slides/Slide5Anniversary';
import Slide6DinnerInvitation from './components/slides/Slide6DinnerInvitation';
import './App.css';

const TOTAL_SLIDES = 7;
// 0.78s fade transition (within the requested 0.7s - 1s range)
const FADE_DURATION_MS = 780;

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState('idle'); // 'idle' | 'exiting' | 'entering'
  const [heartsPaused, setHeartsPaused] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const audioRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const enterFrameRef = useRef(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(RECAP_CONFIG.audioUrl);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      clearTimeout(transitionTimerRef.current);
      cancelAnimationFrame(enterFrameRef.current);
    };
  }, []);

  const startMusicIfAllowed = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio
      .play()
      .then(() => setAudioPlaying(true))
      .catch(() => {
        // Browser autoplay policy may block until explicit audio toggle click
      });
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setAudioPlaying(true))
        .catch(() => setAudioPlaying(false));
    } else {
      audio.pause();
      setAudioPlaying(false);
    }
  }, []);

  const goToSlide = useCallback((nextIndex) => {
    if (isTransitioningRef.current) return;
    if (nextIndex < 0 || nextIndex >= TOTAL_SLIDES) return;

    isTransitioningRef.current = true;
    setTransitionPhase('exiting');

    clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      setCurrentSlide(nextIndex);
      setTransitionPhase('entering');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      cancelAnimationFrame(enterFrameRef.current);
      enterFrameRef.current = requestAnimationFrame(() => {
        enterFrameRef.current = requestAnimationFrame(() => {
          setTransitionPhase('idle');
          isTransitioningRef.current = false;
        });
      });
    }, FADE_DURATION_MS);
  }, []);

  const handleUnlock = useCallback(() => {
    startMusicIfAllowed();
    goToSlide(1);
  }, [goToSlide, startMusicIfAllowed]);

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const handleRestart = useCallback(() => {
    goToSlide(1);
  }, [goToSlide]);

  const isLuxuryTheme = currentSlide === 6;

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide0Login onUnlock={handleUnlock} />;
      case 1:
        return <Slide1Intro onNext={handleNext} />;
      case 2:
        return <Slide2IntroTwo onNext={handleNext} />;
      case 3:
        return <Slide3Memories onNext={handleNext} />;
      case 4:
        return <Slide4Appreciation onNext={handleNext} />;
      case 5:
        return <Slide5Anniversary onNext={handleNext} />;
      case 6:
        return <Slide6DinnerInvitation onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <>
      <GlobalLoader onReady={() => setIsLoaded(true)} />

      <div
        className="app-shell"
        data-theme={isLuxuryTheme ? 'luxury' : 'blush'}
        aria-hidden={!isLoaded}
      >
        <FloatingHearts paused={heartsPaused} />

        <header className="top-bar" aria-label="ตัวควบคุมหน้าเว็บ">
          <div className="top-bar__group">
            <div className="progress-pill" aria-live="polite">
              <span>{currentSlide === 0 ? '2026 → 2027' : `${currentSlide} / ${TOTAL_SLIDES - 1}`}</span>
              <span className="progress-dots" aria-hidden="true">
                {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`progress-dot ${
                      idx === currentSlide
                        ? 'progress-dot--active'
                        : idx < currentSlide
                          ? 'progress-dot--done'
                          : ''
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>

          <div className="top-bar__group">
            <button
              id="toggle-hearts-btn"
              type="button"
              className="icon-pill-btn"
              onClick={() => setHeartsPaused((prev) => !prev)}
              aria-label={heartsPaused ? 'เล่นแอนิเมชันหัวใจ' : 'หยุดแอนิเมชันหัวใจ'}
              title={heartsPaused ? 'เล่นหัวใจลอย' : 'หยุดหัวใจลอย'}
            >
              {heartsPaused ? <Play size={15} /> : <Pause size={15} />}
              <span className="icon-pill-btn__label">{heartsPaused ? 'เล่นหัวใจ' : 'หยุดหัวใจ'}</span>
            </button>

            <button
              id="toggle-audio-btn"
              type="button"
              className="icon-pill-btn"
              onClick={toggleAudio}
              aria-label={audioPlaying ? 'ปิดเสียงเพลงพื้นหลัง' : 'เปิดเสียงเพลงพื้นหลัง'}
              title={audioPlaying ? 'ปิดเพลง' : 'เปิดเพลง'}
            >
              {audioPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span className="icon-pill-btn__label">{audioPlaying ? 'เพลงเปิดอยู่' : 'เปิดเพลง'}</span>
            </button>
          </div>
        </header>

        <main className="slide-stage">
          <div
            className={`slide-transition ${
              transitionPhase === 'exiting'
                ? 'slide-transition--exiting'
                : transitionPhase === 'entering'
                  ? 'slide-transition--entering'
                  : ''
            }`}
          >
            {renderSlide()}
          </div>
        </main>
      </div>
    </>
  );
}
