interface PhotoPortraitProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  kenBurns?: boolean;
  eager?: boolean;
}

export function PhotoPortrait({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  kenBurns = true,
  eager = false,
}: PhotoPortraitProps) {
  return (
    <div className={`relative overflow-hidden bg-[#051B16] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${kenBurns ? 'animate-ken-burns' : ''} ${imgClassName}`}
        style={{ objectPosition }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(212,175,55,0.08) 0%, transparent 28%, transparent 62%, rgba(3,16,13,0.42) 100%)',
        }}
      />
    </div>
  );
}
