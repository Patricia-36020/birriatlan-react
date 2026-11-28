function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#B83227" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="#E5AA53" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M14 38c0-10 8-18 18-18s18 8 18 18z" fill="#E5AA53" />
      <path d="M17 38c2-6 8-11 15-11s13 5 15 11" fill="none" stroke="#D96B27" strokeWidth="3" />
      <path d="M12 38h40l-3 6H15z" fill="#FFF3E0" />
      <path d="M26 16c0-3 2-4 2-7M32 15c0-3 2-4 2-7M38 16c0-3 2-4 2-7" stroke="#FFF3E0" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default Logo;
