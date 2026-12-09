export type Flavour = {
  id: 'bloom' | 'sunwild' | 'root';
  name: string;
  ingredients: string[];
  description: string;
  /** can body colours */
  body: string;
  bodyDeep: string;
  band: string;
  ink: string;
  accent: string;
  /** soft panel behind the can in the collection */
  panel: string;
};

export const FLAVOURS: Flavour[] = [
  {
    id: 'bloom',
    name: 'BLOOM',
    ingredients: ['Hibiscus', 'Blood Orange', 'Ginger'],
    description:
      'Floral, bright and refreshingly vibrant. A lively meeting of hibiscus, citrus and gentle ginger warmth.',
    body: '#8E2F3C',
    bodyDeep: '#5E1E29',
    band: '#F5F1E8',
    ink: '#F8F0E4',
    accent: '#E8A0A8',
    panel: '#F3E3DC',
  },
  {
    id: 'sunwild',
    name: 'SUNWILD',
    ingredients: ['Pineapple', 'Lemongrass', 'Baobab'],
    description:
      'Tropical and refreshing, with bright pineapple, aromatic lemongrass and a subtle tangy finish.',
    body: '#D9A441',
    bodyDeep: '#A97A26',
    band: '#F5F1E8',
    ink: '#2E2A18',
    accent: '#5F6B45',
    panel: '#EFE7CF',
  },
  {
    id: 'root',
    name: 'ROOT',
    ingredients: ['Tamarind', 'Bitter Orange', 'Kola'],
    description:
      'Deep, earthy and intriguingly complex. A botanical blend with fruity depth and a gentle bitter finish.',
    body: '#243D32',
    bodyDeep: '#14241C',
    band: '#BD775C',
    ink: '#F5F1E8',
    accent: '#D77A43',
    panel: '#E4E2D2',
  },
];

/** Minimal botanical line illustration, one per flavour, drawn in SVG. */
function BotanicalMark({ id, colour }: { id: Flavour['id']; colour: string }) {
  const common = {
    fill: 'none',
    stroke: colour,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
  };
  if (id === 'bloom') {
    // Hibiscus bloom: five petals around a stamen
    return (
      <svg viewBox="0 0 100 100" className="can__mark" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            {...common}
            transform={`rotate(${deg} 50 50)`}
            d="M50 50 C 38 34, 38 18, 50 8 C 62 18, 62 34, 50 50 Z"
          />
        ))}
        <path {...common} d="M50 50 C 56 40, 64 34, 74 32" />
        <circle cx="76" cy="31" r="2.4" fill={colour} />
        <circle cx="50" cy="50" r="3" fill={colour} />
      </svg>
    );
  }
  if (id === 'sunwild') {
    // Sun over long grass blades
    return (
      <svg viewBox="0 0 100 100" className="can__mark" aria-hidden="true">
        <circle cx="50" cy="34" r="13" {...common} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            {...common}
            x1="50"
            y1="12"
            x2="50"
            y2="5"
            transform={`rotate(${deg} 50 34)`}
          />
        ))}
        <path {...common} d="M22 92 C 24 72, 28 60, 36 50" />
        <path {...common} d="M38 92 C 39 74, 42 62, 48 54" />
        <path {...common} d="M54 92 C 54 74, 56 62, 61 54" />
        <path {...common} d="M70 92 C 69 72, 66 60, 59 50" />
        <path {...common} d="M84 92 C 80 74, 74 63, 66 55" />
      </svg>
    );
  }
  // Root: a stem splitting into roots
  return (
    <svg viewBox="0 0 100 100" className="can__mark" aria-hidden="true">
      <path {...common} d="M50 44 C 50 30, 44 20, 34 14" />
      <path {...common} d="M50 44 C 50 28, 58 18, 68 12" />
      <path {...common} d="M50 44 L50 58" />
      <path {...common} d="M50 58 C 42 66, 34 74, 26 90" />
      <path {...common} d="M50 58 C 47 70, 45 80, 44 92" />
      <path {...common} d="M50 58 C 54 70, 57 80, 59 92" />
      <path {...common} d="M50 58 C 59 66, 67 74, 75 90" />
      <circle cx="50" cy="50" r="3" fill={colour} />
    </svg>
  );
}

// Deterministic condensation droplets so renders are stable.
const DROPS = [
  [18, 22, 3], [30, 14, 2], [72, 18, 2.5], [84, 30, 3], [12, 44, 2],
  [88, 52, 2], [24, 62, 2.5], [78, 70, 3], [16, 80, 2], [66, 86, 2],
  [40, 90, 2.5], [58, 10, 2], [90, 78, 2], [8, 64, 2.5], [34, 36, 2],
] as const;

/**
 * Premium slim-can mockup built in pure CSS and SVG, so the label text
 * stays crisp and the three flavours read as one packaging family.
 */
export default function Can({
  flavour,
  className = '',
}: {
  flavour: Flavour;
  className?: string;
}) {
  const style = {
    '--can-body': flavour.body,
    '--can-deep': flavour.bodyDeep,
    '--can-band': flavour.band,
    '--can-ink': flavour.ink,
    '--can-accent': flavour.accent,
  } as React.CSSProperties;

  return (
    <div
      className={`can can--${flavour.id} ${className}`}
      style={style}
      role="img"
      aria-label={`OAKEN ${flavour.name} concept can. ${flavour.ingredients.join(', ')}. Botanical Sparkling, concept in development.`}
    >
      <div className="can__top" aria-hidden="true">
        <span className="can__tab" />
      </div>
      <div className="can__body" aria-hidden="true">
        <div className="can__sheen" />
        {DROPS.map(([x, y, s], i) => (
          <span
            key={i}
            className="can__drop"
            style={{ left: `${x}%`, top: `${y}%`, width: s, height: s * 1.35 }}
          />
        ))}
        <p className="can__wordmark">OAKEN</p>
        <p className="can__descriptor">Botanical Sparkling</p>
        <BotanicalMark id={flavour.id} colour={flavour.accent} />
        <p className="can__name">{flavour.name}</p>
        <p className="can__ingredients">{flavour.ingredients.join(' · ')}</p>
        <p className="can__concept">Concept in development</p>
      </div>
      <div className="can__base" aria-hidden="true" />
    </div>
  );
}
