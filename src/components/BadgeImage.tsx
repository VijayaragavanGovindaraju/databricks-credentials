import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';

interface BadgeImageProps {
  src?: string;
  alt: string;
  /** Tailwind classes applied directly to the <img> element */
  imgClassName?: string;
  /** Tailwind classes applied to the fallback container */
  fallbackClassName?: string;
  /** Size of the fallback icon */
  fallbackIconClassName?: string;
  /** Label shown subtly inside the fallback when image fails */
  fallbackLabel?: string;
  /** Loading strategy (defaults to lazy) */
  loading?: 'lazy' | 'eager';
}

/**
 * Displays an official Accredible badge/certificate image with crisp containment,
 * subtle drop-shadow, and a graceful fallback if an image fails to load.
 */
export function BadgeImage({
  src,
  alt,
  imgClassName = 'h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(27,49,57,0.14)]',
  fallbackClassName = 'flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#D1D5DB] bg-[#F8F9FA] text-[#6B7280]',
  fallbackIconClassName = 'h-8 w-8 text-[#9CA3AF]',
  fallbackLabel,
  loading = 'lazy',
}: BadgeImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error state whenever the image source changes (e.g., drawer prev/next navigation)
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={fallbackClassName}
      >
        <Award className={fallbackIconClassName} strokeWidth={1.6} />
        {fallbackLabel && (
          <span className="px-2 text-center font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#6B7280]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={imgClassName}
    />
  );
}
