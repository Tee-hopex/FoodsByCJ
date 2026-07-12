import { useState } from 'react';

interface Props {
  className?: string;
  variant?: 'dark' | 'light';
}

// Falls back to a styled text wordmark until the real logo file is dropped
// into frontend/public/logo.png.
export default function Logo({ className = 'h-10', variant = 'dark' }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span
        className={`font-heading font-bold leading-none ${
          variant === 'light' ? 'text-cream' : 'text-charcoal'
        } ${className.includes('h-') ? 'text-2xl' : ''} ${className}`}
      >
        Foods<span className="text-ember">by</span>CJ
      </span>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="FoodsbyCJ"
      className={`${className} w-auto object-contain`}
      onError={() => setImageFailed(true)}
    />
  );
}
