'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import IntroMark from './IntroMark';

declare global {
  interface Window { __nxtIntro?: boolean }
}

// Runs before the overlay is parsed, so the intro never flashes when it shouldn't play.
// Plays once per browser session, never for reduced-motion users. /?intro replays it.
const gate = `(function(){var d=document.documentElement;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||(sessionStorage.getItem('nxt-intro')&&!/[?&]intro\\b/.test(location.search))){d.classList.add('intro-seen');return}sessionStorage.setItem('nxt-intro','1')}catch(e){}window.__nxtIntro=true})()`;

// When the arrow launches and the screen splits (the .intro-beam delay in globals.css).
const LAUNCH_MS = 1500;

// Server-rendered and driven by CSS, so it plays and clears itself even before hydration.
// JS only removes it afterwards and lets visitors skip it.
export default function IntroLoader() {
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Client-side navigation back to the homepage: remove before paint, never replay.
  useLayoutEffect(() => {
    if (!window.__nxtIntro) document.documentElement.classList.add('intro-seen');
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || done) return;
    const finish = () => {
      window.__nxtIntro = false;
      setDone(true);
    };
    // Not playing, or it already finished before hydration.
    if (!window.__nxtIntro || getComputedStyle(el).visibility === 'hidden') {
      const frame = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(frame);
    }
    // Skipping jumps the whole timeline to the launch instead of cutting it off.
    const skip = () => el.getAnimations?.({ subtree: true }).forEach(animation => {
      if (Number(animation.currentTime) < LAUNCH_MS) animation.currentTime = LAUNCH_MS;
    });
    const onEnd = (e: AnimationEvent) => {
      if (e.target === el) finish();
    };
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    el.addEventListener('animationend', onEnd);
    events.forEach(type => window.addEventListener(type, skip, { once: true, passive: true }));
    return () => {
      el.removeEventListener('animationend', onEnd);
      events.forEach(type => window.removeEventListener(type, skip));
    };
  }, [done]);

  if (done) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: gate }} />
      <div ref={ref} className="intro" aria-hidden="true">
        <div className="intro-half intro-lower">
          <div className="intro-stage"><IntroMark /></div>
          <div className="intro-edge" />
        </div>
        <div className="intro-half intro-upper">
          <div className="intro-stage">
            <div className="intro-ring" />
            <IntroMark live />
          </div>
          <div className="intro-edge" />
        </div>
        <div className="intro-axis"><div className="intro-beam" /></div>
      </div>
    </>
  );
}
