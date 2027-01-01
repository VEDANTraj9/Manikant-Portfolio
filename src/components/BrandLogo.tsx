/** MK monogram on a chamfered plate. The same drawing is in src/app/icon.svg and apple-icon.tsx. */
export default function BrandLogo() {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="Manikant Kumar" className="h-11 w-11">
      <path d="M17 2h30l15 15v30L47 62H17L2 47V17z" fill="#ff4f2b" />
      <path d="M14 45V20l9 13 9-13v25M40 19v26M52 19.500 41 32l11 13" fill="none" stroke="#16141b" strokeWidth="5.5" />
    </svg>
  );
}
