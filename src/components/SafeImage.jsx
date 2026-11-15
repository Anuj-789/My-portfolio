import { useState } from 'react';

// Shows an image; if the file is missing, shows `fallback` instead of a broken icon.
export default function SafeImage({ src, alt, className = '', fallback = null }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
