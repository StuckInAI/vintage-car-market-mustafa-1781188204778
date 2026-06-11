type LogoProps = {
  size?: number;
  showText?: boolean;
};

export default function Logo({ size = 48, showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vccp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c1d1d" />
            <stop offset="100%" stopColor="#3a0d0d" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#vccp-bg)" stroke="#f4d35e" strokeWidth="3" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#f4d35e" strokeWidth="1" opacity="0.5" />
        {/* Vintage car silhouette */}
        <g transform="translate(15,40)">
          <path
            d="M5 18 L10 8 Q14 4 22 4 L40 4 Q48 4 52 8 L60 18 L65 18 Q70 18 70 22 L70 26 L5 26 L0 26 L0 22 Q0 18 5 18 Z"
            fill="#f4d35e"
          />
          <circle cx="15" cy="26" r="5" fill="#1a1a1a" stroke="#f4d35e" strokeWidth="1" />
          <circle cx="55" cy="26" r="5" fill="#1a1a1a" stroke="#f4d35e" strokeWidth="1" />
          <path d="M16 8 L34 8 L34 17 L16 17 Z" fill="#7c1d1d" opacity="0.7" />
          <path d="M36 8 L50 8 L52 17 L36 17 Z" fill="#7c1d1d" opacity="0.7" />
        </g>
        <text x="50" y="82" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" fontWeight="bold" fill="#f4d35e" letterSpacing="1">VCCP</text>
      </svg>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="text-xl font-bold tracking-wide text-vccp-burgundy">VCCP</span>
          <span className="text-[10px] uppercase tracking-widest text-vccp-leather">Vintage Classic Car Portal</span>
        </div>
      )}
    </div>
  );
}
