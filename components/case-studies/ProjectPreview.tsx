'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Props = {
  image: string;
  video?: string;
  alt: string;
  /** Sizing classes for the media box; defaults to a 16:10 desktop screen. */
  className?: string;
  sizes?: string;
};

// Homepage preview for a project card. Shows the screenshot, and when a short
// screen recording exists, loads and loops it only while the card is on
// screen. The screenshot stays for reduced-motion users or if the video fails.
export default function ProjectPreview({
  image,
  video,
  alt,
  className = 'relative aspect-[16/10] overflow-hidden',
  sizes = '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw',
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !video || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    let visible = false;
    let finished = false;
    // A single short preview, under five seconds of playback. Retain the
    // original screenshot for reduced motion and constrained connections.
    const sync = () => {
      if (finished || !visible || document.hidden || motion.matches || network?.saveData || /2g|3g/.test(network?.effectiveType ?? '')) {
        el.pause();
        return;
      }
      if (!el.getAttribute('src')) el.src = video;
      el.play().catch(() => {});
    };
    const stop = () => {
      if (el.currentTime >= 4) { finished = true; el.pause(); }
    };
    const end = () => { finished = true; };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      sync();
    }, { threshold: [0, .25] });
    observer.observe(el);
    el.addEventListener('timeupdate', stop);
    el.addEventListener('ended', end);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      el.pause();
      el.removeEventListener('timeupdate', stop);
      el.removeEventListener('ended', end);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, [video]);

  return (
    <div className={className}>
      <Image
        fill
        src={image}
        alt={alt}
        sizes={sizes}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {video && (
        <video
          ref={ref}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
        />
      )}
    </div>
  );
}
