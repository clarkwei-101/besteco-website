import { useEffect, useState } from 'react';

export interface FadingImageProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
}

const FadingImage: React.FC<FadingImageProps> = ({
  src,
  alt = '',
  className,
  style,
}) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.onerror = () => setLoaded(true);
    img.src = src;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{
        opacity: loaded ? 1 : 0,
        transition: 'opacity 800ms ease-in-out',
        ...style,
      }}
      loading="lazy"
      decoding="async"
    />
  );
};

export default FadingImage;