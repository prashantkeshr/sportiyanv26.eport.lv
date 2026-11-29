/** Decorative SVG field/court illustrations for sport detail hero banners */

interface Props {
  sportId: string;
  className?: string;
}

export default function SportIllustration({ sportId, className }: Props) {
  const p = {
    viewBox: '0 0 400 200',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
    preserveAspectRatio: 'xMidYMid slice',
  } as const;

  switch (sportId) {

    /* ── Cricket ──────────────────────────────────── */
    case 'cricket': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0d1f0d" />
        {/* Outfield */}
        <ellipse cx="200" cy="100" rx="175" ry="88" fill="#1a3a1a" />
        <ellipse cx="200" cy="100" rx="175" ry="88" fill="none" stroke="#2a5a2a" strokeWidth="2" />
        {/* Inner circle */}
        <ellipse cx="200" cy="100" rx="90" ry="45" fill="#1f451f" />
        <ellipse cx="200" cy="100" rx="90" ry="45" fill="none" stroke="#3a7a3a" strokeWidth="1.5" />
        {/* Pitch */}
        <rect x="165" y="68" width="70" height="64" rx="2" fill="#c8a96e" />
        <rect x="165" y="68" width="70" height="64" rx="2" fill="none" stroke="#b8955a" strokeWidth="1" />
        {/* Creases */}
        <line x1="165" y1="82"  x2="235" y2="82"  stroke="white" strokeWidth="1.5" opacity="0.9" />
        <line x1="165" y1="118" x2="235" y2="118" stroke="white" strokeWidth="1.5" opacity="0.9" />
        {/* Stumps */}
        <line x1="193" y1="68" x2="193" y2="82" stroke="#8B6914" strokeWidth="2" />
        <line x1="200" y1="66" x2="200" y2="82" stroke="#8B6914" strokeWidth="2" />
        <line x1="207" y1="68" x2="207" y2="82" stroke="#8B6914" strokeWidth="2" />
        <line x1="193" y1="118" x2="193" y2="132" stroke="#8B6914" strokeWidth="2" />
        <line x1="200" y1="118" x2="200" y2="134" stroke="#8B6914" strokeWidth="2" />
        <line x1="207" y1="118" x2="207" y2="132" stroke="#8B6914" strokeWidth="2" />
        {/* Boundary rope */}
        <ellipse cx="200" cy="100" rx="174" ry="87" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
      </svg>
    );

    /* ── Football / Soccer ────────────────────────── */
    case 'football': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0a1f0a" />
        {/* Pitch */}
        <rect x="20" y="10" width="360" height="180" fill="#1a4a1a" />
        <rect x="20" y="10" width="360" height="180" fill="none" stroke="white" strokeWidth="2" opacity="0.8" />
        {/* Center line */}
        <line x1="200" y1="10" x2="200" y2="190" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Center circle */}
        <circle cx="200" cy="100" r="35" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <circle cx="200" cy="100" r="2" fill="white" opacity="0.8" />
        {/* Left goal box */}
        <rect x="20" y="65" width="52" height="70" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <rect x="20" y="80" width="22" height="40" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Right goal box */}
        <rect x="328" y="65" width="52" height="70" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <rect x="358" y="80" width="22" height="40" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Goals */}
        <rect x="8" y="82" width="12" height="36" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
        <rect x="380" y="82" width="12" height="36" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
        {/* Penalty spots */}
        <circle cx="62" cy="100" r="2" fill="white" opacity="0.6" />
        <circle cx="338" cy="100" r="2" fill="white" opacity="0.6" />
        {/* Corner arcs */}
        <path d="M20 10 A8 8 0 0 1 28 18" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
        <path d="M380 10 A8 8 0 0 0 372 18" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
        <path d="M20 190 A8 8 0 0 0 28 182" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
        <path d="M380 190 A8 8 0 0 1 372 182" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
      </svg>
    );

    /* ── Basketball ───────────────────────────────── */
    case 'basketball': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#1a1206" />
        {/* Hardwood floor */}
        <rect width="400" height="200" fill="#c8873a" opacity="0.15" />
        {/* Court outline */}
        <rect x="15" y="8" width="370" height="184" fill="none" stroke="white" strokeWidth="2" opacity="0.8" />
        {/* Center line */}
        <line x1="200" y1="8" x2="200" y2="192" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Center circle */}
        <circle cx="200" cy="100" r="40" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Left key */}
        <rect x="15" y="60" width="80" height="80" fill="rgba(201,100,30,0.3)" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <path d="M95 60 A40 40 0 0 1 95 140" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <circle cx="62" cy="100" r="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Right key */}
        <rect x="305" y="60" width="80" height="80" fill="rgba(201,100,30,0.3)" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <path d="M305 60 A40 40 0 0 0 305 140" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <circle cx="338" cy="100" r="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.8" />
        {/* Three point arcs */}
        <path d="M15 48 L52 48 A65 65 0 0 1 52 152 L15 152" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
        <path d="M385 48 L348 48 A65 65 0 0 0 348 152 L385 152" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
        {/* Backboards */}
        <line x1="15" y1="84" x2="15" y2="116" stroke="white" strokeWidth="3" opacity="0.5" />
        <line x1="385" y1="84" x2="385" y2="116" stroke="white" strokeWidth="3" opacity="0.5" />
        {/* Wood grain lines */}
        {[30,60,90,120,150,180,210,240,270,300,330,360].map(x => (
          <line key={x} x1={x} y1="8" x2={x} y2="192" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
      </svg>
    );

    /* ── Tennis ───────────────────────────────────── */
    case 'tennis': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0f1a0a" />
        {/* Clay court */}
        <rect x="20" y="10" width="360" height="180" fill="#8B3A1A" opacity="0.6" />
        <rect x="20" y="10" width="360" height="180" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
        {/* Doubles alleys */}
        <line x1="58" y1="10" x2="58" y2="190" stroke="white" strokeWidth="1" opacity="0.6" />
        <line x1="342" y1="10" x2="342" y2="190" stroke="white" strokeWidth="1" opacity="0.6" />
        {/* Service boxes */}
        <line x1="58" y1="68" x2="342" y2="68" stroke="white" strokeWidth="1.5" opacity="0.9" />
        <line x1="58" y1="132" x2="342" y2="132" stroke="white" strokeWidth="1.5" opacity="0.9" />
        <line x1="200" y1="68" x2="200" y2="132" stroke="white" strokeWidth="1.5" opacity="0.9" />
        {/* Baselines */}
        <line x1="58" y1="10" x2="342" y2="10" stroke="white" strokeWidth="2" opacity="0.0" />
        {/* Net */}
        <line x1="20" y1="100" x2="380" y2="100" stroke="white" strokeWidth="3" opacity="0.9" />
        <line x1="20" y1="96" x2="380" y2="96" stroke="white" strokeWidth="1" opacity="0.4" />
        <line x1="20" y1="104" x2="380" y2="104" stroke="white" strokeWidth="1" opacity="0.4" />
        {/* Net posts */}
        <line x1="20"  y1="88" x2="20"  y2="112" stroke="white" strokeWidth="3" />
        <line x1="380" y1="88" x2="380" y2="112" stroke="white" strokeWidth="3" />
        {/* Center service mark */}
        <line x1="199" y1="68" x2="201" y2="78" stroke="white" strokeWidth="1.5" opacity="0.8" />
        <line x1="199" y1="122" x2="201" y2="132" stroke="white" strokeWidth="1.5" opacity="0.8" />
      </svg>
    );

    /* ── Formula 1 / Motorsport ───────────────────── */
    case 'formula-1':
    case 'motorsport': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0d0d0d" />
        {/* Race track */}
        <path
          d="M60 160 Q40 160 30 140 L30 60 Q30 40 50 40 L180 40 Q220 40 230 60 L260 120 Q270 150 290 155 L350 155 Q380 155 380 130 L380 70 Q380 45 355 45 L310 45"
          stroke="#333" strokeWidth="40" fill="none" strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M60 160 Q40 160 30 140 L30 60 Q30 40 50 40 L180 40 Q220 40 230 60 L260 120 Q270 150 290 155 L350 155 Q380 155 380 130 L380 70 Q380 45 355 45 L310 45"
          stroke="#444" strokeWidth="38" fill="none" strokeLinecap="round" strokeLinejoin="round"
        />
        {/* Track center line */}
        <path
          d="M60 160 Q40 160 30 140 L30 60 Q30 40 50 40 L180 40 Q220 40 230 60 L260 120 Q270 150 290 155 L350 155 Q380 155 380 130 L380 70 Q380 45 355 45 L310 45"
          stroke="white" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="8 8" opacity="0.4"
        />
        {/* Start/finish line */}
        {[0,1,2,3,4,5].map(i => (
          <rect key={i} x={58 + i * 7} y={147} width="6" height="8"
            fill={i % 2 === 0 ? 'white' : '#1a1a1a'} opacity="0.9" />
        ))}
        {/* Kerbs (red/white) */}
        {[0,1,2,3].map(i => (
          <rect key={i} x={28} y={58 + i * 12} width="6" height="6"
            fill={i % 2 === 0 ? '#cc2200' : 'white'} opacity="0.8" />
        ))}
        {/* Speed lines */}
        {[80,120,160,200].map(x => (
          <line key={x} x1={x} y1="30" x2={x + 15} y2="50"
            stroke="rgba(255,80,0,0.2)" strokeWidth="2" />
        ))}
      </svg>
    );

    /* ── Badminton ────────────────────────────────── */
    case 'badminton': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0a1520" />
        {/* Court */}
        <rect x="30" y="10" width="340" height="180" fill="#1a3550" opacity="0.8" />
        <rect x="30" y="10" width="340" height="180" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
        {/* Singles lines */}
        <line x1="66" y1="10" x2="66" y2="190" stroke="white" strokeWidth="1" opacity="0.6" />
        <line x1="334" y1="10" x2="334" y2="190" stroke="white" strokeWidth="1" opacity="0.6" />
        {/* Service lines */}
        <line x1="30" y1="52" x2="370" y2="52" stroke="white" strokeWidth="1" opacity="0.8" />
        <line x1="30" y1="148" x2="370" y2="148" stroke="white" strokeWidth="1" opacity="0.8" />
        {/* Back service lines */}
        <line x1="30" y1="30" x2="370" y2="30" stroke="white" strokeWidth="1" opacity="0.6" />
        <line x1="30" y1="170" x2="370" y2="170" stroke="white" strokeWidth="1" opacity="0.6" />
        {/* Center line (service only) */}
        <line x1="200" y1="52" x2="200" y2="148" stroke="white" strokeWidth="1" opacity="0.8" />
        {/* Net */}
        <line x1="30" y1="100" x2="370" y2="100" stroke="white" strokeWidth="3" opacity="0.9" />
        <line x1="30" y1="97" x2="370" y2="97" stroke="white" strokeWidth="0.8" opacity="0.3" />
        <line x1="30" y1="103" x2="370" y2="103" stroke="white" strokeWidth="0.8" opacity="0.3" />
        {/* Net posts */}
        <line x1="30"  y1="88" x2="30"  y2="112" stroke="white" strokeWidth="3" />
        <line x1="370" y1="88" x2="370" y2="112" stroke="white" strokeWidth="3" />
      </svg>
    );

    /* ── Chess ────────────────────────────────────── */
    case 'chess': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#1a1430" />
        {/* Chess board (partial, artistic perspective) */}
        {[0,1,2,3,4,5,6,7].map(row => (
          [0,1,2,3,4,5,6,7].map(col => (
            <rect
              key={`${row}-${col}`}
              x={col * 50}
              y={row * 25}
              width="50"
              height="25"
              fill={(row + col) % 2 === 0 ? 'rgba(180,150,100,0.5)' : 'rgba(80,50,30,0.5)'}
            />
          ))
        ))}
        {/* Overlay gradient for depth */}
        <rect width="400" height="200"
          fill="linear-gradient(to bottom, transparent 50%, rgba(26,20,48,0.8) 100%)" />
        <defs>
          <linearGradient id="chess-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="40%" stopColor="transparent" />
            <stop offset="100%" stopColor="#1a1430" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#chess-fade)" />
        {/* Grid overlay */}
        {[50,100,150,200,250,300,350].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        ))}
        {[25,50,75,100,125,150,175].map(y => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        ))}
      </svg>
    );

    /* ── Swimming / Pool ──────────────────────────── */
    case 'swimming': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#061822" />
        {/* Pool lanes */}
        <rect x="10" y="8" width="380" height="184" fill="#0a3a5a" rx="4" />
        {/* Lane lines */}
        {[1,2,3,4,5,6,7].map(i => (
          <line key={i} x1="10" y1={8 + i * 23} x2="390" y2={8 + i * 23}
            stroke="#1a6a9a" strokeWidth="8" opacity="0.6" />
        ))}
        {/* Pool outline */}
        <rect x="10" y="8" width="380" height="184" fill="none" stroke="#1a8aba" strokeWidth="2" rx="4" />
        {/* T-marks (turn indicators) */}
        {[1,2,3,4,5,6,7,8].map(i => {
          const y = 8 + (i - 0.5) * 23;
          return (
            <g key={i}>
              <line x1="10" y1={y} x2="35" y2={y} stroke="red" strokeWidth="1.5" opacity="0.7" />
              <line x1="390" y1={y} x2="365" y2={y} stroke="red" strokeWidth="1.5" opacity="0.7" />
            </g>
          );
        })}
        {/* Wave shimmer effect */}
        {[0,1,2,3,4,5,6,7,8].map(i => (
          <path key={i}
            d={`M 10 ${16 + i * 23} Q 50 ${10 + i * 23} 90 ${16 + i * 23} Q 130 ${22 + i * 23} 170 ${16 + i * 23} Q 210 ${10 + i * 23} 250 ${16 + i * 23} Q 290 ${22 + i * 23} 330 ${16 + i * 23} Q 370 ${10 + i * 23} 390 ${16 + i * 23}`}
            stroke="rgba(100,200,255,0.1)" strokeWidth="1.5" fill="none"
          />
        ))}
      </svg>
    );

    /* ── Athletics / Running Track ────────────────── */
    case 'athletics':
    case 'track-and-field': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0a1a08" />
        {/* Track surface */}
        <ellipse cx="200" cy="100" rx="180" ry="90" fill="#8B3010" opacity="0.7" />
        <ellipse cx="200" cy="100" rx="180" ry="90" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
        {/* Inner field */}
        <ellipse cx="200" cy="100" rx="140" ry="65" fill="#1a4a1a" />
        <ellipse cx="200" cy="100" rx="140" ry="65" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
        {/* Lane lines */}
        {[1,2,3,4,5,6,7].map(i => (
          <ellipse key={i} cx="200" cy="100"
            rx={140 + i * 5.5} ry={65 + i * 3.5}
            fill="none" stroke="white" strokeWidth="0.8" opacity="0.4" />
        ))}
        {/* Straight sections */}
        <rect x="20" y="77" width="360" height="10" fill="rgba(255,255,255,0.05)" />
        <rect x="20" y="113" width="360" height="10" fill="rgba(255,255,255,0.05)" />
        {/* Start/finish line */}
        <line x1="200" y1="10" x2="200" y2="77" stroke="white" strokeWidth="2" opacity="0.8" />
        {/* Hurdles (small marks) */}
        {[80,120,160,240,280,320].map(x => (
          <line key={x} x1={x} y1="77" x2={x} y2="87" stroke="white" strokeWidth="1.5" opacity="0.5" />
        ))}
      </svg>
    );

    /* ── Kabaddi ──────────────────────────────────── */
    case 'kabaddi': return (
      <svg {...p}>
        <rect width="400" height="200" fill="#1a1206" />
        {/* Court */}
        <rect x="20" y="15" width="360" height="170" fill="#8B6914" opacity="0.3" />
        <rect x="20" y="15" width="360" height="170" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
        {/* Center line */}
        <line x1="200" y1="15" x2="200" y2="185" stroke="white" strokeWidth="2.5" opacity="0.9" />
        {/* Baulk lines */}
        <line x1="20" y1="80" x2="200" y2="80" stroke="white" strokeWidth="1.5" opacity="0.7" />
        <line x1="200" y1="120" x2="380" y2="120" stroke="white" strokeWidth="1.5" opacity="0.7" />
        {/* Bonus lines */}
        <line x1="20" y1="55" x2="200" y2="55" stroke="white" strokeWidth="1" strokeDasharray="8 4" opacity="0.5" />
        <line x1="200" y1="145" x2="380" y2="145" stroke="white" strokeWidth="1" strokeDasharray="8 4" opacity="0.5" />
        {/* Court label guides */}
        <line x1="20" y1="100" x2="380" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
      </svg>
    );

    /* ── Default / Generic ────────────────────────── */
    default: return (
      <svg {...p}>
        <rect width="400" height="200" fill="#0a0f1e" />
        {/* Geometric abstract pattern */}
        <circle cx="200" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        <circle cx="200" cy="100" r="55" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <circle cx="200" cy="100" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        {/* Radiating lines */}
        {[0,45,90,135,180,225,270,315].map(deg => {
          const rad = deg * Math.PI / 180;
          return (
            <line key={deg}
              x1={200 + Math.cos(rad) * 30} y1={100 + Math.sin(rad) * 30}
              x2={200 + Math.cos(rad) * 90} y2={100 + Math.sin(rad) * 90}
              stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          );
        })}
        {/* Diamond grid */}
        {[-3,-2,-1,0,1,2,3].map(i => (
          <line key={`h${i}`} x1="0" y1={100 + i * 25} x2="400" y2={100 + i * 25}
            stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        ))}
        {[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => (
          <line key={`v${i}`} x1={200 + i * 40} y1="0" x2={200 + i * 40} y2="200"
            stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        ))}
      </svg>
    );
  }
}
