import type {
  CeramicPiece,
  FilterOption,
  GlazeSample,
  NavRoute,
  ProcessStep,
} from '../types/ceramic';

export const ROUTE_SECTION_MAP: Record<NavRoute, string> = {
  '/': 'inicio',
  '/piezas': 'coleccion',
  '/nosotros': 'oficio',
  '/encuentra-tu-pieza': 'encuentra-tu-pieza',
};

export const FILTER_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'Todas las piezas' },
  { value: 'botanica', label: 'Botánica & Contemplativa' },
  { value: 'ludica', label: 'Lúdica & Narrativa' },
  { value: 'utilitaria', label: 'Mesa & Uso Diario' },
];

export const PIECES: CeramicPiece[] = [
  {
    id: 'gres-01',
    title: 'Florero Acanalado Celadón',
    category: 'botanica',
    categoryLabel: 'Botánica & Contemplativa',
    glaze: 'Verde agua de alta temperatura',
    technique:
      'Levantado a mano y tallado vertical con herramienta de madera; base en gres crudo.',
    dimensions: '14 cm alto × 8 cm diámetro',
    accentColor: '#2F7A78',
    accentBgClass: 'bg-gres-glaze',
    secondaryColor: '#D8C7B0',
    illustrationType: 'vase',
    previewViews: ['main', 'detail', 'side'],
  },
  {
    id: 'gres-02',
    title: 'Taza Corazón en Relieve',
    category: 'ludica',
    categoryLabel: 'Lúdica & Narrativa',
    glaze: 'Gres crema moteado + cobalto + detalle coral',
    technique:
      'Modelada a pellizco sin molde, asa estirada a mano y corazón aplicado en relieve.',
    dimensions: '9.5 cm alto · 260 ml',
    accentColor: '#C85A48',
    accentBgClass: 'bg-gres-heart',
    secondaryColor: '#2B5B84',
    illustrationType: 'mug-heart',
    previewViews: ['main', 'detail'],
  },
  {
    id: 'gres-03',
    title: 'Vaso Silvestre Textura Impresa',
    category: 'botanica',
    categoryLabel: 'Botánica & Contemplativa',
    glaze: 'Blanco hueso satinado y borde tostado',
    technique: 'Plancha manual con impresión botánica puntual y unión vista.',
    dimensions: '11 cm alto × 7.5 cm diámetro',
    accentColor: '#665B52',
    accentBgClass: 'bg-gres-muted',
    secondaryColor: '#EAE1D2',
    illustrationType: 'cup-botanical',
  },
  {
    id: 'gres-04',
    title: 'Pequeño Búho Guardián',
    category: 'ludica',
    categoryLabel: 'Lúdica & Narrativa',
    glaze: 'Óxidos naturales y esmalte turquesa',
    technique:
      'Esculpido macizo y ahuecado manual; plumaje inciso uno a uno.',
    dimensions: '10.5 cm alto',
    accentColor: '#2B5B84',
    accentBgClass: 'bg-gres-cobalt',
    secondaryColor: '#2F7A78',
    illustrationType: 'owl',
    previewViews: ['main', 'detail'],
  },
  {
    id: 'gres-05',
    title: 'Cuenco de Mesa Cobalto',
    category: 'utilitaria',
    categoryLabel: 'Mesa & Uso Diario',
    glaze: 'Interior azul cobalto profundo, exterior gres visto',
    technique: 'Pellizco y paleteado manual; pie torneado a mano.',
    dimensions: '6.5 cm alto × 14 cm diámetro',
    accentColor: '#2B5B84',
    accentBgClass: 'bg-gres-cobalt',
    secondaryColor: '#D8C7B0',
    illustrationType: 'bowl',
    previewViews: ['main', 'detail'],
  },
  {
    id: 'gres-06',
    title: 'Taza Flor Incisa',
    category: 'utilitaria',
    categoryLabel: 'Mesa & Uso Diario',
    glaze: 'Esmalte agua marina con esgrafiado floral',
    technique:
      'Modelado manual y dibujo esgrafiado sobre engobe antes de la quema en alta.',
    dimensions: '9 cm alto · 240 ml',
    accentColor: '#2F7A78',
    accentBgClass: 'bg-gres-glaze',
    secondaryColor: '#C85A48',
    illustrationType: 'mug-flower',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Pasta de Gres',
    description:
      'Seleccionamos pastas de gres ricas en minerales que, tras vitrificar, ofrecen una resistencia extraordinaria al uso cotidiano y una textura cálida al tacto en las bases sin esmaltar.',
    numberColorClass: 'text-gres-glaze',
  },
  {
    number: '02',
    title: 'Modelado Directo',
    description:
      'Pellizco, rollos, talla e incisión directa. Los moldes solo intervienen de forma puntual para imprimir relieves o tramas sobre la superficie, jamás para dar volumen a la pieza.',
    numberColorClass: 'text-gres-cobalt',
  },
  {
    number: '03',
    title: 'Esmaltes de Alta',
    description:
      'Formulaciones minerales que funden junto con el gres a más de 1.240 °C, creando profundidad vítrea, motas naturales y transiciones irrepetibles entre pieza y pieza.',
    numberColorClass: 'text-gres-heart',
  },
  {
    number: '04',
    title: 'Oficio Cotidiano',
    description:
      'Exploración formal y afectiva en cada horneada: desde mini floreros silvestres hasta personajes, búhos y corazones esculpidos con humor y ternura.',
    numberColorClass: 'text-gres-ink',
  },
];

export const GLAZE_SAMPLES: GlazeSample[] = [
  {
    name: 'Verde Agua Esmalte',
    finish: 'Brillo Celadón',
    description: 'Óxidos de cobre y hierro en reducción suave.',
    swatchClass: 'bg-[#2F7A78]',
    badgeClass: 'text-white/90 bg-black/20',
  },
  {
    name: 'Azul Cobalto',
    finish: 'Vítreo Profundo',
    description: 'Interiores de tazas, asas y trazos narrativos.',
    swatchClass: 'bg-[#2B5B84]',
    badgeClass: 'text-white/90 bg-black/20',
  },
  {
    name: 'Coral & Terracota',
    finish: 'Acento Cálido',
    description: 'Corazones en relieve, mejillas y detalles afectivos.',
    swatchClass: 'bg-[#C85A48]',
    badgeClass: 'text-white/90 bg-black/20',
  },
  {
    name: 'Gres Crema Moteado',
    finish: 'Gres Visto',
    description: 'Pasta natural vitrificada con puntos de hierro.',
    swatchClass: 'bg-[#E5D9C5] border border-gres-border',
    badgeClass: 'text-gres-ink bg-white/60',
  },
];
