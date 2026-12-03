export type Point2D = readonly [number, number];

export type FacetTone = 'top' | 'left' | 'right';

export interface LogoFacet {
  readonly points: readonly Point2D[];
  readonly tone: FacetTone;
}

export interface LogoPolyline {
  readonly points: readonly Point2D[];
}

export const JN_LOGO_VIEWBOX = '0 0 512 512';

export const JN_LOGO_PALETTE = {
  background: '#1b43ff',
  stroke: '#061047',
  top: '#f6f3ec',
  left: '#a9c4ff',
  right: '#08155c',
  rightEmissive: '#0d2280',
  bevel: '#0d2185',
  bracket: '#ffe08a',
  bracketEmissive: '#3d3012',
} as const;

export const JN_LOGO_FACETS: readonly LogoFacet[] = [
  // Top diamond
  { points: [[256, 42], [292, 63], [256, 84], [220, 63]], tone: 'top' },
  { points: [[220, 63], [256, 84], [256, 122], [220, 101]], tone: 'left' },
  { points: [[256, 84], [292, 63], [292, 101], [256, 122]], tone: 'right' },

  // Bottom diamond
  { points: [[256, 390], [292, 411], [256, 432], [220, 411]], tone: 'top' },
  { points: [[220, 411], [256, 432], [256, 470], [220, 449]], tone: 'left' },
  { points: [[256, 432], [292, 411], [292, 449], [256, 470]], tone: 'right' },

  // Letter J
  { points: [[184, 132], [224, 155], [184, 178], [144, 155]], tone: 'top' },
  { points: [[184, 178], [224, 155], [224, 335], [184, 358]], tone: 'right' },
  { points: [[104, 265], [144, 242], [184, 265], [144, 288]], tone: 'top' },
  { points: [[104, 265], [144, 288], [144, 335], [104, 312]], tone: 'left' },
  { points: [[144, 288], [184, 311], [184, 358], [144, 335]], tone: 'left' },
  { points: [[104, 312], [184, 358], [184, 392], [104, 346]], tone: 'right' },

  // Letter N — left pillar
  { points: [[264, 145], [300, 166], [264, 187], [228, 166]], tone: 'top' },
  { points: [[228, 166], [264, 187], [264, 365], [228, 344]], tone: 'left' },
  { points: [[264, 187], [300, 166], [300, 344], [264, 365]], tone: 'right' },

  // Letter N — diagonal
  { points: [[264, 187], [300, 166], [376, 275], [340, 296]], tone: 'top' },
  { points: [[264, 187], [340, 296], [340, 345], [264, 236]], tone: 'left' },

  // Letter N — right pillar
  { points: [[376, 145], [412, 166], [376, 187], [340, 166]], tone: 'top' },
  { points: [[340, 166], [376, 187], [376, 365], [340, 344]], tone: 'left' },
  { points: [[376, 187], [412, 166], [412, 344], [376, 365]], tone: 'right' },
];

export const JN_LOGO_BRACKETS: readonly LogoPolyline[] = [
  { points: [[220, 82], [110, 145], [110, 185]] },
  { points: [[292, 82], [402, 145], [402, 185]] },
  { points: [[220, 430], [110, 367], [110, 327]] },
  { points: [[292, 430], [402, 367], [402, 327]] },
];

export function pointsToSvgAttr(points: readonly Point2D[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}
