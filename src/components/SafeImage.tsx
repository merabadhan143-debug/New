import {useState} from 'react';
import {HeartHandshake} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle = 'Mera Bandhan',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5ECEE] via-[#FFF9F0] to-[#F4EBD8] text-[#681C32] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <HeartHandshake className="h-9 w-9 text-[#C6A15B] mb-2" strokeWidth={1.5} />
        <p className="font-editorial text-lg font-semibold">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F4EBD8]/40 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
