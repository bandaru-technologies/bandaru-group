/**
 * Real product photography isn't available yet, so every product image slot
 * shows this "Coming Soon" placeholder instead of random stock photos.
 * Swap this out once real Bandaru Silks photos are ready.
 */
export default function ComingSoonImage({ className = '', compact = false }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#d7f0e2] to-[#a7d9bd] text-center text-[#065f46] ${className}`}
    >
      <span className={compact ? 'text-base' : 'text-3xl'}>🧵</span>
      <span className={`font-semibold uppercase tracking-wide ${compact ? 'text-[8px]' : 'text-xs'}`}>
        {compact ? 'Soon' : 'Photo Coming Soon'}
      </span>
    </div>
  );
}
