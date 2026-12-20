import type { FilterOption, GlazeSample, ProcessStep } from '../types/ceramic';

export const FILTER_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'Todas las piezas' },
  { value: 'botanica', label: 'Botánica & Contemplativa' },
  { value: 'ludica', label: 'Lúdica & Narrativa' },
  { value: 'utilitaria', label: 'Mesa & Uso Diario' },
];

export const HERO_PIECE_SHORT_ID = 'p4t7w1';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Pasta de Gres',
    description:
      'Seleccionamos pastas de gres ricas en minerales que, tras vitrificar, ofrecen una resistencia extraordinaria al uso cotidiano y una textura cálida al tacto en las bases sin esmaltar.',
  },
  {
    number: '02',
    title: 'Modelado Directo',
    description:
      'Pellizco, rollos, talla e incisión directa. Los moldes solo intervienen de forma puntual para imprimir relieves o tramas sobre la superficie, jamás para dar volumen a la pieza.',
  },
  {
    number: '03',
    title: 'Esmaltes de Alta',
    description:
      'Formulaciones minerales que funden junto con el gres a más de 1.240 °C, creando profundidad vítrea, motas naturales y transiciones irrepetibles entre pieza y pieza.',
  },
  {
    number: '04',
    title: 'Oficio Cotidiano',
    description:
      'Exploración formal y afectiva en cada horneada: desde mini floreros silvestres hasta personajes, búhos y corazones esculpidos con humor y ternura.',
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
