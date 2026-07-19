export default function Logo({ light = false, className = '' }) {
  return (
    <div className={`flex items-center gap-2 font-serif font-semibold text-xl ${light ? 'text-white' : 'text-navy'} ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-7 h-7" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 32 C30 18 38 10 50 10 C62 10 70 18 70 32" stroke="currentColor" strokeWidth="7" fill="none"/>
        <rect x="20" y="30" width="60" height="55" rx="10" fill="currentColor"/>
        <path d="M35 55 L60 30 L85 22 L78 46 L52 62 Z" fill="#F4B73D"/>
      </svg>
      Marketi
    </div>
  );
}
