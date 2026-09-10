import { useEffect, useRef, useState } from 'react';

interface FadingVideoProps {
  src: string | string[];
  poster?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Pause playback when the video scrolls out of view to save CPU/battery. */
  pauseWhenOffscreen?: boolean;
  /**
   * If true (default), the video loops forever. If false, the video plays
   * once and then pauses on the last frame while remaining fully visible
   * (no fade-out at the tail).
   */
  loop?: boolean;
}

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const FadingVideo: React.FC<FadingVideoProps> = ({
  src,
  poster,
  className,
  style,
  pauseWhenOffscreen = false,
  loop = true,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [hasError, setHasError] = useState(false);
  const sources = Array.isArray(src) ? src : [src];
  const shouldLoop = loop && sources.length === 1;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Users with reduced motion: skip fade animations.
    const reduced = prefersReducedMotion();

    const fadeTo = (target: number, duration: number) => {
      if (reduced) {
        video.style.opacity = String(target);
        return;
      }
      const start = performance.now();
      const startOpacity = parseFloat(getComputedStyle(video).opacity || '1');
      const animate = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        video.style.opacity = String(startOpacity + (target - startOpacity) * progress);
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(animate);
    };

    const onLoaded = () => fadeTo(1, 500);
    const onError = () => {
      setHasError(true);
      fadeTo(0, 250);
    };
    const onTimeUpdate = () => {
      // Only fade out near the end when we plan to loop or roll to the next
      // source. Otherwise the video should freeze on its last frame at full
      // opacity.
      if (!shouldLoop) return;
      if (video.duration && video.duration - video.currentTime <= 0.55) {
        fadeTo(0, 550);
      }
    };
    const onEnded = () => {
      if (loop && sources.length === 1) {
        // Single-source loop: restart and fade back in.
        video.currentTime = 0;
        video.play().then(() => fadeTo(1, 500)).catch(() => {});
      } else if (loop && sources.length > 1) {
        // Multi-source loop: advance to the next clip in the cycle.
        setIndex((i) => (i + 1) % sources.length);
      } else {
        // Play-once: pause on the final frame and keep it fully visible.
        video.pause();
        video.style.opacity = '1';
      }
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('error', onError);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('error', onError);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [index, sources.length, shouldLoop]);

  // Optional IntersectionObserver to pause when offscreen
  useEffect(() => {
    if (!pauseWhenOffscreen) return;
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [pauseWhenOffscreen]);

  if (hasError) return null;

  return (
    <video
      ref={videoRef}
      src={sources[index]}
      poster={poster}
      className={className}
      style={{ opacity: 0, ...style }}
      autoPlay
      muted
      loop={shouldLoop}
      playsInline
      preload="metadata"
    />
  );
};

export default FadingVideo;
