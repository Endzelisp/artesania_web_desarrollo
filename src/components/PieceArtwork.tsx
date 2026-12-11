import type { ArtworkView, IllustrationType } from '../types/ceramic';

interface PieceArtworkProps {
  type: IllustrationType;
  title: string;
  view?: ArtworkView;
}

export function PieceArtwork({ type, title, view = 'main' }: PieceArtworkProps) {
  switch (type) {
    case 'vase':
      if (view === 'detail') {
        return (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label={`${title} — detalle de tallado y base en gres`}
          >
            <rect x="44" y="24" width="152" height="106" rx="18" fill="#2F7A78" />
            <path
              d="M72 34 L72 122 M96 34 L96 122 M120 34 L120 122 M144 34 L144 122 M168 34 L168 122"
              stroke="#1E5250"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M84 40 L84 114 M132 40 L132 114"
              stroke="#85C2BE"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.4"
            />
            <path d="M44 126 L196 126 L192 152 C156 158, 84 158, 48 152 Z" fill="#D8C7B0" />
            <circle cx="88" cy="140" r="1.4" fill="#8C7B6B" />
            <circle cx="148" cy="144" r="1.6" fill="#8C7B6B" />
            <circle cx="118" cy="136" r="1.2" fill="#8C7B6B" />
          </svg>
        );
      }

      if (view === 'side') {
        return (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label={`${title} — vista superior de boca y esmalte`}
          >
            <ellipse cx="120" cy="152" rx="60" ry="10" fill="#DDD0BC" />
            <ellipse cx="120" cy="96" rx="52" ry="46" fill="#2F7A78" />
            <ellipse cx="120" cy="92" rx="34" ry="28" fill="#215856" />
            <ellipse cx="120" cy="90" rx="22" ry="17" fill="#184341" />
            <path
              d="M82 76 C74 90, 76 108, 88 122"
              stroke="#85C2BE"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
          </svg>
        );
      }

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
      if (view === 'detail') {
        return (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label={`${title} — vista del asa y esmalte interior`}
          >
            <ellipse cx="120" cy="156" rx="68" ry="9" fill="#DDD0BC" />
            <path
              d="M92 84 C68 82, 66 122, 94 126"
              stroke="#2B5B84"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M88 72 C86 102, 89 132, 95 148 C112 153, 134 153, 150 148 C156 132, 158 102, 156 72 Z"
              fill="#FAF6F0"
              stroke="#DFD3C1"
              strokeWidth="1.4"
            />
            <ellipse cx="122" cy="72" rx="34" ry="6" fill="#2B5B84" />
            <circle cx="110" cy="100" r="1.4" fill="#8C7B6B" />
            <circle cx="138" cy="122" r="1.5" fill="#8C7B6B" />
            <circle cx="116" cy="134" r="1.2" fill="#8C7B6B" />
          </svg>
        );
      }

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
      if (view === 'detail') {
        return (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label={`${title} — vista lateral y textura de plumaje`}
          >
            <ellipse cx="120" cy="156" rx="62" ry="9" fill="#DDD0BC" />
            <path
              d="M92 146 C86 112, 90 74, 100 56 L114 62 C128 60, 140 70, 146 90 C152 114, 150 134, 146 146 Z"
              fill="#2B5B84"
            />
            <path
              d="M104 94 Q118 102 132 94 M102 108 Q118 116 134 108 M104 122 Q118 130 132 122"
              stroke="#85C2BE"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="134" cy="76" r="7" fill="#FAF6F0" />
            <circle cx="135" cy="76" r="2.8" fill="#24211E" />
          </svg>
        );
      }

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
      if (view === 'detail') {
        return (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label={`${title} — vista cenital del esmalte cobalto`}
          >
            <ellipse cx="120" cy="96" rx="64" ry="56" fill="#D8C7B0" />
            <ellipse cx="120" cy="96" rx="56" ry="48" fill="#2B5B84" />
            <ellipse cx="120" cy="96" rx="22" ry="18" fill="#22496B" opacity="0.5" />
            <path
              d="M82 72 C72 86, 74 106, 86 120"
              stroke="#6A9BC3"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
          </svg>
        );
      }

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
