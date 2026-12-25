export function Mark({size = 22}: {size?: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="mark">
      <path d="M4 20V15M10 20V9M16 20V4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <rect x="19" y="16" width="3" height="4" fill="currentColor" className="mark-signal" />
    </svg>
  );
}
