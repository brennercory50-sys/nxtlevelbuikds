'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './immersive/immersive.module.css';

type Props = { src: string; className?: string };
type NetworkInfo = EventTarget & { saveData?: boolean; effectiveType?: string };

// Automatic playback is optional. The user's pause/play choice is separate
// from asynchronous media events, including an in-flight autoplay request.
export default function HeroVideo({ src, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const control = useRef<(intent: 'play' | 'pause') => void>(() => {});
  const [ready, setReady] = useState(false);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    let visible = false;
    let loaded = document.readyState === 'complete';
    let manualPause = false;
    let autoplayBlocked = false;
    let pending = false;
    let disposed = false;
    let generation = 0;
    const permitted = () => !motion.matches && !net?.saveData && !/2g|3g/.test(net?.effectiveType ?? '');
    const canPlay = () => loaded && visible && !document.hidden && permitted() && !manualPause && !disposed;

    function stop() {
      generation++;
      pending = false;
      video!.pause();
      if (!disposed) setPlaying(false);
    }

    function start(manual = false) {
      if (!video || !canPlay() || (!manual && (autoplayBlocked || pending))) return;
      if (!video.getAttribute('src')) {
        video.defaultMuted = true;
        video.muted = true;
        video.src = src;
        setAvailable(true);
      }
      if (!manual && !video.paused) return;
      const request = ++generation;
      pending = true;
      // Invoked synchronously inside a real click for manual playback.
      video.play().then(() => {
        if (disposed || request !== generation) return;
        pending = false;
        if (!canPlay()) stop();
        else { setReady(true); setPlaying(!video.paused); }
      }).catch(() => {
        if (disposed || request !== generation) return;
        pending = false;
        autoplayBlocked = true;
        setPlaying(false);
      });
    }

    function sync() {
      if (!canPlay()) { stop(); return; }
      start();
    }

    control.current = intent => {
      manualPause = intent === 'pause';
      if (manualPause) { stop(); return; }
      autoplayBlocked = false;
      // Re-evaluate the hero position now, not only the last observer event.
      const rect = video.getBoundingClientRect();
      const intersection = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(0, rect.top));
      visible = rect.height > 0 && intersection / rect.height >= .15;
      start(true);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .15;
      sync();
    }, { threshold: [0, .15] });
    observer.observe(video);
    const onLoad = () => { loaded = true; sync(); };
    window.addEventListener('load', onLoad, { once: true });
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    net?.addEventListener?.('change', sync);
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener('load', onLoad);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
      net?.removeEventListener?.('change', sync);
      stop();
      control.current = () => {};
    };
  }, [src]);

  return (
    <>
      <video
        ref={ref}
        className={`${className} transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={event => {
          if (!event.currentTarget.paused) { setReady(true); setPlaying(true); }
        }}
        onPause={() => setPlaying(false)}
        onError={() => { setReady(false); setPlaying(false); setAvailable(false); }}
      />
      {available && <button type="button" className={styles.videoControl} data-hero-video-control
        onClick={() => control.current(playing ? 'pause' : 'play')}>
        {playing ? 'Pause background video' : 'Play background video'}
      </button>}
    </>
  );
}
