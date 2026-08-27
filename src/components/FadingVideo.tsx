import { useEffect, useRef, useState } from 'react';

interface FadingVideoProps {
  src: string | string[];
  className?: string;
  style?: React.CSSProperties;
}

const FadingVideo: React.FC<FadingVideoProps> = ({ src, className, style }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const sources = Array.isArray(src) ? src : [src];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const fadeTo = (target: number, duration: number) => {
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
    const onTimeUpdate = () => {
      if (video.duration && video.duration - video.currentTime <= 0.55) {
        fadeTo(0, 550);
      }
    };
    const onEnded = () => {
      if (sources.length === 1) {
        video.currentTime = 0;
        video.play().then(() => fadeTo(1, 500)).catch(() => {});
      } else {
        setIndex((i) => (i + 1) % sources.length);
      }
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [index, sources.length]);

  return (
    <video
      ref={videoRef}
      src={sources[index]}
      className={className}
      style={{ opacity: 0, ...style }}
      autoPlay
      muted
      playsInline
      preload="auto"
    />
  );
};

export default FadingVideo;