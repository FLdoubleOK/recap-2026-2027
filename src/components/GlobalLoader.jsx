import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { getAllImageUrls, RECAP_CONFIG } from '../config/recapData';

const preloadedImageCache = [];

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    preloadedImageCache.push(img);
    const finish = () => resolve();
    img.onload = finish;
    img.onerror = finish;
    img.src = src;
    if (img.complete) finish();
  });
}

function preloadAudio(src) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const audio = new Audio();
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(finish, 2500);
    audio.addEventListener('canplaythrough', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    audio.addEventListener('error', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    audio.preload = 'auto';
    audio.src = src;
    audio.load();
  });
}

function preloadVideo(src) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const video = document.createElement('video');
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(finish, 3000);
    video.addEventListener('loadeddata', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    video.addEventListener('error', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    video.preload = 'auto';
    video.src = src;
    video.load();
  });
}

export default function GlobalLoader({ onReady }) {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    let active = true;
    const imageUrls = getAllImageUrls();
    const videoUrls = RECAP_CONFIG.videosToPreload || [];
    const tasks = [
      ...imageUrls.map((url) => () => preloadImage(url)),
      ...videoUrls.map((url) => () => preloadVideo(url)),
      ...(RECAP_CONFIG.audioUrl ? [() => preloadAudio(RECAP_CONFIG.audioUrl)] : []),
    ];

    const total = Math.max(tasks.length, 1);
    let completed = 0;

    const minDisplayDelay = new Promise((resolve) => setTimeout(resolve, 650));

    const runAll = Promise.all(
      tasks.map((task) =>
        task().finally(() => {
          completed += 1;
          if (active) {
            setProgress(Math.round((completed / total) * 100));
          }
        })
      )
    );

    Promise.all([runAll, minDisplayDelay]).then(() => {
      if (!active) return;
      setProgress(100);
      setTimeout(() => {
        if (!active) return;
        setIsHidden(true);
        onReady?.();
      }, 240);
      setTimeout(() => {
        if (!active) return;
        setIsRemoved(true);
      }, 1050);
    });

    return () => {
      active = false;
    };
  }, [onReady]);

  if (isRemoved) return null;

  return (
    <div
      className={`global-loader ${isHidden ? 'global-loader--done' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="กำลังเตรียมความทรงจำปี 2026"
    >
      <div className="loader-card">
        <div className="loader-heart-wrap" aria-hidden="true">
          <Heart size={30} fill="currentColor" strokeWidth={1.6} />
        </div>
        <h2 className="loader-title">กำลังเตรียมความทรงจำของเรา...</h2>
        <p className="loader-subtitle">Recap 2026 → Happy New Year 2027</p>
        <div className="loader-track" aria-hidden="true">
          <div className="loader-fill" style={{ inlineSize: `${progress}%` }} />
        </div>
        <span className="loader-percent">{progress}%</span>
      </div>
    </div>
  );
}
