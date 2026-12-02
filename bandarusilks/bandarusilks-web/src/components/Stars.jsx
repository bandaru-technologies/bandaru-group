export default function Stars({ value = 0, className = '' }) {
  return (
    <span className={`text-amber-500 ${className}`} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (n <= Math.round(value) ? '★' : '☆'))}
    </span>
  );
}
