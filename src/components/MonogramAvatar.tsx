interface MonogramAvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'creator' | 'brand';
}

export function MonogramAvatar({
  initials,
  size = 'md',
  variant = 'creator',
}: MonogramAvatarProps) {
  const sizeClasses = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-14 h-14 text-sm',
    lg: 'w-20 h-20 md:w-24 md:h-24 text-xl md:text-2xl',
  }[size];

  const surfaceClasses =
    variant === 'brand'
      ? 'bg-white text-[#050505] border border-white'
      : 'bg-[#0D0D0F] text-white border border-white/25';

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-display font-semibold tracking-tight shrink-0 select-none ${sizeClasses} ${surfaceClasses}`}
    >
      {initials}
    </div>
  );
}
