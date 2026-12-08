export const MODELS = [
  { id: 'awa', name: 'Awa', img: '/img/models/model-awa.webp' },
  { id: 'paul', name: 'Paul', img: '/img/models/model-paul.webp' },
  { id: 'grace', name: 'Grace', img: '/img/models/model-grace.webp' },
  { id: 'junior', name: 'Junior', img: '/img/models/model-junior.webp' },
]

// Frontal SVG frame renders for models without a generated transparent front PNG
export function FrameSvg({ type = 'square', color = '#141414', accent = '#d4af37', className = '' }) {
  const id = `grad-${type}-${color.replace('#', '')}`

  const shapes = {
    pilot: (
      <>
        <path
          d="M16 32 C16 20, 44 16, 102 16 C158 16, 180 28, 184 44 L216 44 C220 28, 242 16, 298 16 C356 16, 384 20, 384 32 L382 68 C378 118, 344 146, 294 146 C244 146, 222 104, 214 66 C206 58, 194 58, 186 66 C178 104, 156 146, 106 146 C56 146, 22 118, 18 68 Z"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="15"
          strokeLinejoin="round"
        />
        <rect x="172" y="17" width="56" height="16" rx="4" fill={color} />
        <path d="M12 46 h14 M20 38 v18 M374 46 h14 M380 38 v18" stroke="#c9ccd1" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    square: (
      <>
        <rect x="20" y="22" width="154" height="114" rx="22" fill="rgba(255,255,255,0.06)" stroke={`url(#${id})`} strokeWidth="17" />
        <rect x="226" y="22" width="154" height="114" rx="22" fill="rgba(255,255,255,0.06)" stroke={`url(#${id})`} strokeWidth="17" />
        <path d="M174 48 Q200 38 226 48" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" />
        <path d="M12 48 h16 M22 40 v18 M372 48 h16 M378 40 v18" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    geo: (
      <>
        <polygon
          points="24,38 58,20 156,20 176,42 168,128 118,140 42,130 20,86"
          fill="rgba(255,255,255,0.05)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <polygon
          points="376,38 342,20 244,20 224,42 232,128 282,140 358,130 380,86"
          fill="rgba(255,255,255,0.05)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <rect x="166" y="22" width="68" height="16" rx="6" fill={color} />
        <circle cx="28" cy="52" r="3" fill={accent} />
        <circle cx="28" cy="62" r="3" fill={accent} />
        <circle cx="372" cy="52" r="3" fill={accent} />
        <circle cx="372" cy="62" r="3" fill={accent} />
      </>
    ),
    cat: (
      <>
        <path
          d="M16 28 C48 20, 124 22, 174 52 C178 96, 154 134, 102 134 C54 134, 24 98, 16 28 Z"
          fill="rgba(255,255,255,0.06)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path
          d="M384 28 C352 20, 276 22, 226 52 C222 96, 246 134, 298 134 C346 134, 376 98, 384 28 Z"
          fill="rgba(255,255,255,0.06)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path d="M170 54 Q200 44 230 54" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
        <polygon points="10,28 28,22 24,40" fill={accent} />
        <polygon points="390,28 372,22 376,40" fill={accent} />
      </>
    ),
    cazal: (
      <>
        <path
          d="M18 24 H176 V96 C176 126, 146 142, 98 142 C46 142, 18 118, 18 82 Z"
          fill="rgba(255,255,255,0.06)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path
          d="M224 24 H382 V82 C382 118, 354 142, 302 142 C254 142, 224 126, 224 96 Z"
          fill="rgba(255,255,255,0.06)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <rect x="166" y="20" width="68" height="16" rx="4" fill={color} />
        <rect x="6" y="40" width="22" height="24" rx="4" fill="none" stroke={accent} strokeWidth="5" />
        <rect x="372" y="40" width="22" height="24" rx="4" fill="none" stroke={accent} strokeWidth="5" />
      </>
    ),
    butterfly: (
      <>
        <path
          d="M18 32 C62 18, 146 28, 174 56 C176 102, 148 134, 96 134 C46 134, 22 96, 18 32 Z"
          fill="rgba(15, 91, 63, 0.14)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path
          d="M382 32 C338 18, 254 28, 226 56 C224 102, 252 134, 304 134 C354 134, 378 96, 382 32 Z"
          fill="rgba(15, 91, 63, 0.14)"
          stroke={`url(#${id})`}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path d="M172 56 Q200 46 228 56" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
      </>
    ),
    rect: (
      <>
        <rect x="20" y="34" width="154" height="90" rx="16" fill="rgba(255,255,255,0.06)" stroke={`url(#${id})`} strokeWidth="16" />
        <rect x="226" y="34" width="154" height="90" rx="16" fill="rgba(255,255,255,0.06)" stroke={`url(#${id})`} strokeWidth="16" />
        <path d="M174 54 Q200 44 226 54" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
        <circle cx="24" cy="52" r="5" fill="#d0d4dc" />
        <circle cx="376" cy="52" r="5" fill="#d0d4dc" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 400 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="50%" stopColor={color} stopOpacity="0.88" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      {shapes[type] || shapes.square}
      {/* Subtle lens specular highlight */}
      <path d="M46 44 L74 104 M254 44 L282 104" stroke="rgba(255,255,255,0.22)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function FrameGraphic({ product, className = '' }) {
  if (product.tryon) {
    return <img src={product.tryon} alt={product.name} className={className} draggable={false} />
  }
  const primaryColor = product.colors?.[0] || '#141414'
  const accent = product.id.includes('cat') || product.id.includes('cazal') || product.id.includes('prada') ? '#d4af37' : '#cfd3da'
  return <FrameSvg type={product.frame} color={primaryColor} accent={accent} className={className} />
}

export function ShapeIcon({ shape }) {
  switch (shape) {
    case 'Aviateur':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <path d="M8 14 H52 V28 C52 38 40 42 28 42 C14 42 8 34 8 24 Z" />
          <path d="M68 14 H112 V24 C112 34 106 42 92 42 C80 42 68 38 68 28 Z" />
          <path d="M50 14 H70" />
        </svg>
      )
    case 'Carrée':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <rect x="10" y="9" width="42" height="30" rx="6" />
          <rect x="68" y="9" width="42" height="30" rx="6" />
          <path d="M52 18 Q60 14 68 18" />
        </svg>
      )
    case 'Géométrique':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <polygon points="10,16 24,8 48,8 53,20 48,38 18,38 8,28" />
          <polygon points="110,16 96,8 72,8 67,20 72,38 102,38 112,28" />
          <path d="M52 16 H68" />
        </svg>
      )
    case 'Œil de chat':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <path d="M6 10 C22 8 44 10 53 20 C52 34 40 40 26 40 C12 40 8 26 6 10 Z" />
          <path d="M114 10 C98 8 76 10 67 20 C68 34 80 40 94 40 C108 40 112 26 114 10 Z" />
          <path d="M53 20 Q60 16 67 20" />
        </svg>
      )
    case 'Papillon':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <path d="M8 12 C24 6 44 12 52 22 C50 36 38 40 24 38 C12 36 8 24 8 12 Z" />
          <path d="M112 12 C96 6 76 12 68 22 C70 36 82 40 96 38 C108 36 112 24 112 12 Z" />
          <path d="M52 22 H68" />
        </svg>
      )
    case 'Rectangle':
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <rect x="8" y="13" width="44" height="22" rx="4" />
          <rect x="68" y="13" width="44" height="22" rx="4" />
          <path d="M52 20 Q60 16 68 20" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 48" fill="none" strokeWidth="2.5">
          <circle cx="31" cy="24" r="16" />
          <circle cx="89" cy="24" r="16" />
          <path d="M47 22 Q60 17 73 22" />
        </svg>
      )
  }
}
