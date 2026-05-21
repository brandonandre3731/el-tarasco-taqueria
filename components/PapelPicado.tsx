const FLAG_COLORS = ["#1F7A3A", "#F5EBD8", "#C8241E", "#F4B61C"];

export function PapelPicado() {
  const flags = Array.from({ length: 20 }, (_, i) => ({
    x: i * 80,
    fill: FLAG_COLORS[i % FLAG_COLORS.length],
  }));

  return (
    <div className="papel-picado" aria-hidden="true">
      <svg viewBox="0 0 1600 56" preserveAspectRatio="none">
        <defs>
          <symbol id="ppFlag" viewBox="0 0 80 56">
            <path d="M 4 0 L 76 0 L 76 32 L 40 50 L 4 32 Z" />
            <g fill="#1A1410">
              <circle cx="20" cy="14" r="3" />
              <circle cx="40" cy="12" r="3" />
              <circle cx="60" cy="14" r="3" />
              <rect x="32" y="20" width="16" height="3" />
              <rect x="24" y="27" width="32" height="2" />
            </g>
            <path
              d="M 18 36 L 24 42 L 30 36 L 36 42 L 42 36 L 48 42 L 54 36 L 60 42"
              stroke="#1A1410"
              strokeWidth="1.5"
              fill="none"
            />
          </symbol>
        </defs>
        <line x1="0" y1="0" x2="1600" y2="0" stroke="#F4B61C" strokeWidth="1" opacity="0.5" />
        {flags.map((f, i) => (
          <use key={i} href="#ppFlag" x={f.x} y="0" width="80" height="56" fill={f.fill} />
        ))}
      </svg>
    </div>
  );
}
