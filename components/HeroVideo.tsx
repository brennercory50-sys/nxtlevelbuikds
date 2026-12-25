'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './immersive/immersive.module.css';

type Props = { src: string; className?: string };
type NetworkInfo = EventTarget & { saveData?: boolean; effectiveType?: string };

// The original image remains behind the video. Only load the footage after
// page load, on a suitable connection, while the hero is visible.
export default function HeroVideo({ src, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const resume = useRef<() => void>(() => {});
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
    const permitted = () => !motion.matches && !net?.saveData && !/2g|3g/.test(net?.effectiveType ?? '');
    function sync() {
      if (!video) return;
      if (!loaded || !visible || document.hidden || manualPause.current || !permitted()) {
        video.pause();
        return;
      }
      if (!video.getAttribute('src')) {
        video.muted = true;
        video.src = src;
        setAvailable(true);
      }
      video.play().catch(() => { /* Static image and manual play remain available. */ });
    }
    resume.current = sync;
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
      observer.disconnect();
      window.removeEventListener('load', onLoad);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
      net?.removeEventListener?.('change', sync);
      video.pause();
      resume.current = () => {};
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
        onPlaying={() => { setReady(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => { setReady(false); setPlaying(false); setAvailable(false); }}
      />
      {available && <button type="button" className={styles.videoControl}
        onClick={() => {
          const el = ref.current;
          if (!el) return;
          manualPause.current = !el.paused;
          resume.current();
        }}>
        {playing ? 'Pause background video' : 'Play background video'}
      </button>}
    </>
  );
}
