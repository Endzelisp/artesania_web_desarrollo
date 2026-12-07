import type { IllustrationType } from '../types/ceramic';

interface PieceArtworkProps {
  type: IllustrationType;
  title: string;
}

export function PieceArtwork({ type, title }: PieceArtworkProps) {
  switch (type) {
    case 'vase':
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="156" rx="68" ry="9" fill="#DDD0BC" />
          <path
            d="M96 54 C90 82, 86 116, 92 142 L148 142 C154 116, 150 82, 144 54 Z"
            fill="#2F7A78"
          />
          <path
            d="M108 58 L106 138 M120 58 L120 138 M132 58 L134 138"
            stroke="#1E5250"
            strokeWidth="1.5"
            opacity="0.55"
          />
          <path
            d="M92 142 L148 142 L146 152 C132 155, 108 155, 94 152 Z"
            fill="#D8C7B0"
          />
          <ellipse cx="120" cy="54" rx="24" ry="4.5" fill="#215856" />
        </svg>
      );

    case 'mug-heart':
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="156" rx="70" ry="9" fill="#DDD0BC" />
          <path
            d="M150 84 C172 82, 174 122, 148 126"
            stroke="#2B5B84"
            strokeWidth="7.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M84 72 C82 102, 86 132, 92 148 C110 153, 132 153, 148 148 C154 132, 157 102, 155 72 Z"
            fill="#FAF6F0"
            stroke="#DFD3C1"
            strokeWidth="1.4"
          />
          <ellipse cx="119.5" cy="72" rx="35.5" ry="6" fill="#2B5B84" />
          <path
            d="M119 118 C119 118, 108 110, 108 103 C108 98.5, 111.5 96, 115 96 C117.5 96, 119 98, 119 98 C119 98, 120.5 96, 123 96 C126.5 96, 130 98.5, 130 103 C130 110, 119 118, 119 118 Z"
            fill="#C85A48"
          />
        </svg>
      );

    case 'cup-botanical':
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="156" rx="66" ry="9" fill="#DDD0BC" />
          <path
            d="M90 66 L86 146 C106 152, 134 152, 154 146 L150 66 Z"
            fill="#F2ECE1"
            stroke="#D7C9B4"
            strokeWidth="1.5"
          />
          <ellipse cx="120" cy="66" rx="30" ry="5" fill="#DFD3C1" />
          <path
            d="M120 134 L120 88 M120 116 L108 104 M120 106 L133 95 M120 96 L110 86"
            stroke="#665B52"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'owl':
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="156" rx="62" ry="9" fill="#DDD0BC" />
          <path
            d="M88 146 C82 112, 86 72, 96 54 L106 62 C115 59, 125 59, 134 62 L144 54 C154 72, 158 112, 152 146 Z"
            fill="#2B5B84"
          />
          <circle cx="108" cy="84" r="10" fill="#FAF6F0" />
          <circle cx="132" cy="84" r="10" fill="#FAF6F0" />
          <circle cx="108" cy="84" r="4" fill="#24211E" />
          <circle cx="132" cy="84" r="4" fill="#24211E" />
          <polygon points="120,91 115,99 125,99" fill="#C85A48" />
          <path
            d="M104 114 Q112 120 120 114 Q128 120 136 114"
            stroke="#85C2BE"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'bowl':
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="154" rx="76" ry="9" fill="#DDD0BC" />
          <path
            d="M62 88 C64 126, 86 144, 120 144 C154 144, 176 126, 178 88 Z"
            fill="#D8C7B0"
          />
          <ellipse cx="120" cy="88" rx="58" ry="12" fill="#2B5B84" />
          <path d="M102 143 L138 143 L136 149 L104 149 Z" fill="#BFA98E" />
        </svg>
      );

    case 'mug-flower':
    default:
      return (
        <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="120" cy="156" rx="68" ry="9" fill="#DDD0BC" />
          <path
            d="M150 84 C172 82, 174 122, 148 126"
            stroke="#2F7A78"
            strokeWidth="7.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M84 72 C82 102, 86 132, 92 148 C110 153, 132 153, 148 148 C154 132, 157 102, 155 72 Z"
            fill="#2F7A78"
          />
          <ellipse cx="119.5" cy="72" rx="35.5" ry="6" fill="#205957" />
          <circle cx="119" cy="108" r="5" fill="#C85A48" />
          <circle cx="119" cy="96" r="4" fill="#FAF6F0" />
          <circle cx="119" cy="120" r="4" fill="#FAF6F0" />
          <circle cx="107" cy="108" r="4" fill="#FAF6F0" />
          <circle cx="131" cy="108" r="4" fill="#FAF6F0" />
        </svg>
      );
  }
}
